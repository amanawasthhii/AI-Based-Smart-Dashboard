"""
Shelf life estimation model
Predicts remaining shelf life and expiry dates
"""

import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Any, List


class ShelfLifeEstimator:
    """
    Estimates remaining shelf life based on multiple factors
    Uses kinetic models and machine learning
    """
    
    def __init__(self):
        # Base shelf life for different food categories (in days)
        self.base_shelf_life = {
            'Fruits': 7,
            'Vegetables': 5,
            'Dairy': 10,
            'Meat': 5,
            'Seafood': 3,
            'Bakery': 7,
            'Beverages': 30,
            'Others': 7
        }
        
        # Specific food items with known shelf life
        self.food_shelf_life = {
            # Fruits
            'apple': 14, 'banana': 5, 'orange': 10, 'strawberry': 3,
            'grape': 7, 'mango': 7, 'watermelon': 10,
            
            # Vegetables
            'lettuce': 5, 'tomato': 7, 'carrot': 14, 'broccoli': 5,
            'cucumber': 7, 'onion': 21, 'potato': 30,
            
            # Dairy
            'milk': 7, 'cheese': 14, 'yogurt': 14, 'butter': 30,
            'cream': 7, 'ice cream': 60,
            
            # Meat
            'chicken': 2, 'beef': 5, 'pork': 5, 'lamb': 5,
            'ground meat': 2,
            
            # Seafood
            'fish': 2, 'shrimp': 2, 'crab': 3, 'lobster': 2,
            'salmon': 2
        }
    
    def predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict remaining shelf life
        
        Args:
            features: Dictionary containing food sample features
            
        Returns:
            Dictionary with shelf life prediction
        """
        # Extract features
        category = features.get('food_category', 'Others')
        item_name = features.get('item_name', '').lower()
        temp = features.get('storage_temp', 4.0)
        humidity = features.get('storage_humidity', 65.0)
        days_stored = features.get('days_stored', 0)
        initial_quality = features.get('initial_quality', 100.0)
        packaging = features.get('packaging_type', 'sealed')
        
        # Get base shelf life
        if item_name in self.food_shelf_life:
            base_days = self.food_shelf_life[item_name]
        else:
            base_days = self.base_shelf_life.get(category, 7)
        
        # Calculate temperature factor (Q10 rule)
        # Every 10°C increase doubles spoilage rate
        optimal_temp = 4.0
        temp_diff = temp - optimal_temp
        temp_factor = np.power(0.5, temp_diff / 10)  # Inverse for shelf life
        
        # Humidity factor
        optimal_humidity = 65.0
        humidity_diff = abs(humidity - optimal_humidity)
        humidity_factor = 1.0 - (humidity_diff / 100.0)
        humidity_factor = max(0.5, min(1.0, humidity_factor))
        
        # Packaging factor
        packaging_multipliers = {
            'open': 0.5,
            'wrapped': 0.8,
            'sealed': 1.0,
            'vacuum': 1.8,
            'modified_atmosphere': 2.2
        }
        packaging_factor = packaging_multipliers.get(packaging, 1.0)
        
        # Quality factor
        quality_factor = initial_quality / 100.0
        
        # Calculate total shelf life
        total_shelf_life = (
            base_days * 
            temp_factor * 
            humidity_factor * 
            packaging_factor * 
            quality_factor
        )
        
        # Calculate remaining shelf life
        days_remaining = max(0, total_shelf_life - days_stored)
        
        # Calculate expiry date
        expiry_date = datetime.now() + timedelta(days=days_remaining)
        
        # Generate growth curve (microbial growth prediction)
        growth_curve = self._generate_growth_curve(
            days_stored,
            total_shelf_life,
            temp,
            humidity
        )
        
        # Generate quality degradation curve
        quality_degradation = self._generate_quality_curve(
            days_stored,
            total_shelf_life,
            initial_quality
        )
        
        return {
            'days_remaining': days_remaining,
            'total_shelf_life': total_shelf_life,
            'expiry_date': expiry_date.strftime('%Y-%m-%d'),
            'expiry_timestamp': expiry_date.isoformat(),
            'days_stored': days_stored,
            'percentage_used': min(100, (days_stored / total_shelf_life) * 100),
            'growth_curve': growth_curve,
            'quality_degradation': quality_degradation,
            'factors': {
                'base_days': base_days,
                'temperature_impact': temp_factor,
                'humidity_impact': humidity_factor,
                'packaging_impact': packaging_factor,
                'quality_impact': quality_factor
            }
        }
    
    def _generate_growth_curve(
        self,
        days_stored: int,
        total_days: float,
        temp: float,
        humidity: float
    ) -> List[Dict[str, Any]]:
        """Generate microbial growth curve over time"""
        curve = []
        
        # Growth rate depends on temperature
        growth_rate = 0.1 * np.power(2, (temp - 4) / 10)
        
        # Generate curve for total shelf life + 5 days
        for day in range(int(total_days + 5)):
            # Logistic growth model
            # N(t) = K / (1 + (K - N0) / N0 * exp(-r * t))
            K = 100  # Carrying capacity (maximum spoilage)
            N0 = 1   # Initial microbial load
            t = day
            
            growth = K / (1 + ((K - N0) / N0) * np.exp(-growth_rate * t))
            
            # Add some randomness for realism
            growth += np.random.normal(0, 2)
            growth = max(0, min(100, growth))
            
            curve.append({
                'day': day,
                'microbial_load': round(growth, 1),
                'is_safe': growth < 60,
                'status': 'safe' if growth < 40 else 'warning' if growth < 70 else 'danger'
            })
        
        return curve
    
    def _generate_quality_curve(
        self,
        days_stored: int,
        total_days: float,
        initial_quality: float
    ) -> List[Dict[str, Any]]:
        """Generate quality degradation curve"""
        curve = []
        
        for day in range(int(total_days + 5)):
            # Exponential decay model
            # Q(t) = Q0 * exp(-k * t)
            decay_rate = 0.05
            quality = initial_quality * np.exp(-decay_rate * day)
            
            # Add some variation
            quality += np.random.normal(0, 1)
            quality = max(0, min(100, quality))
            
            curve.append({
                'day': day,
                'quality': round(quality, 1),
                'grade': self._get_quality_grade(quality)
            })
        
        return curve
    
    def _get_quality_grade(self, quality: float) -> str:
        """Convert quality score to grade"""
        if quality >= 90:
            return 'A+'
        elif quality >= 80:
            return 'A'
        elif quality >= 70:
            return 'B'
        elif quality >= 60:
            return 'C'
        elif quality >= 50:
            return 'D'
        else:
            return 'F'
    
    def estimate_with_interventions(
        self,
        features: Dict[str, Any],
        interventions: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Estimate shelf life with different interventions
        
        Args:
            features: Base food sample features
            interventions: List of interventions to simulate
            
        Returns:
            Comparison of shelf life with different interventions
        """
        baseline = self.predict(features)
        results = {'baseline': baseline, 'interventions': []}
        
        for intervention in interventions:
            # Apply intervention
            modified_features = features.copy()
            modified_features.update(intervention['changes'])
            
            # Predict with intervention
            prediction = self.predict(modified_features)
            
            results['interventions'].append({
                'name': intervention['name'],
                'prediction': prediction,
                'improvement': prediction['days_remaining'] - baseline['days_remaining']
            })
        
        return results
    
    def batch_estimate(self, samples: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Estimate shelf life for multiple samples"""
        results = []
        for sample in samples:
            prediction = self.predict(sample)
            results.append({
                'sample_id': sample.get('id'),
                'prediction': prediction
            })
        return results
