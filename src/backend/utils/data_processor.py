"""
Data processing utilities for the spoilage prediction system
"""

import pandas as pd
import numpy as np
from typing import Dict, List, Any
import json
import csv
from datetime import datetime


class DataProcessor:
    """Handles data processing, cleaning, and transformation"""
    
    def __init__(self):
        self.required_columns = [
            'food_category',
            'item_name',
            'storage_temp',
            'storage_humidity'
        ]
    
    def process_batch_file(self, filepath: str) -> List[Dict[str, Any]]:
        """
        Process batch file (CSV or Excel) containing multiple food samples
        
        Args:
            filepath: Path to the file
            
        Returns:
            List of processed samples
        """
        # Determine file type
        if filepath.endswith('.csv'):
            df = pd.read_csv(filepath)
        elif filepath.endswith(('.xlsx', '.xls')):
            df = pd.read_excel(filepath)
        else:
            raise ValueError(f"Unsupported file format: {filepath}")
        
        # Validate columns
        missing_cols = [col for col in self.required_columns if col not in df.columns]
        if missing_cols:
            raise ValueError(f"Missing required columns: {missing_cols}")
        
        # Clean data
        df = self.clean_dataframe(df)
        
        # Convert to list of dictionaries
        samples = df.to_dict('records')
        
        # Process each sample
        processed_samples = []
        for idx, sample in enumerate(samples):
            processed = self.process_single_sample(sample)
            processed['batch_index'] = idx
            processed_samples.append(processed)
        
        return processed_samples
    
    def clean_dataframe(self, df: pd.DataFrame) -> pd.DataFrame:
        """Clean and validate dataframe"""
        # Remove duplicates
        df = df.drop_duplicates()
        
        # Handle missing values
        df = self.handle_missing_values(df)
        
        # Validate ranges
        df = self.validate_ranges(df)
        
        # Standardize column names
        df.columns = df.columns.str.lower().str.replace(' ', '_')
        
        return df
    
    def handle_missing_values(self, df: pd.DataFrame) -> pd.DataFrame:
        """Handle missing values in the dataset"""
        # Fill numeric columns with median
        numeric_columns = df.select_dtypes(include=[np.number]).columns
        for col in numeric_columns:
            if col in df.columns:
                df[col].fillna(df[col].median(), inplace=True)
        
        # Fill categorical columns with mode
        categorical_columns = df.select_dtypes(include=['object']).columns
        for col in categorical_columns:
            if col in df.columns and not df[col].empty:
                df[col].fillna(df[col].mode()[0] if not df[col].mode().empty else 'Unknown', inplace=True)
        
        return df
    
    def validate_ranges(self, df: pd.DataFrame) -> pd.DataFrame:
        """Validate and clip values to acceptable ranges"""
        # Temperature: -20 to 40°C
        if 'storage_temp' in df.columns:
            df['storage_temp'] = df['storage_temp'].clip(-20, 40)
        
        # Humidity: 0 to 100%
        if 'storage_humidity' in df.columns:
            df['storage_humidity'] = df['storage_humidity'].clip(0, 100)
        
        # pH: 0 to 14
        if 'ph_level' in df.columns:
            df['ph_level'] = df['ph_level'].clip(0, 14)
        
        # Moisture: 0 to 100%
        if 'moisture_content' in df.columns:
            df['moisture_content'] = df['moisture_content'].clip(0, 100)
        
        # Quality: 0 to 100
        if 'initial_quality' in df.columns:
            df['initial_quality'] = df['initial_quality'].clip(0, 100)
        
        # Days stored: >= 0
        if 'days_stored' in df.columns:
            df['days_stored'] = df['days_stored'].clip(lower=0)
        
        return df
    
    def process_single_sample(self, sample: Dict[str, Any]) -> Dict[str, Any]:
        """Process a single food sample"""
        processed = {}
        
        # Copy all fields
        for key, value in sample.items():
            if pd.notna(value):
                processed[key] = value
        
        # Set defaults for missing fields
        processed.setdefault('storage_temp', 4.0)
        processed.setdefault('storage_humidity', 65.0)
        processed.setdefault('packaging_type', 'sealed')
        processed.setdefault('days_stored', 0)
        processed.setdefault('initial_quality', 100.0)
        processed.setdefault('ph_level', 7.0)
        processed.setdefault('moisture_content', 50.0)
        processed.setdefault('oxygen_level', 21.0)
        
        # Add processing timestamp
        processed['processed_at'] = datetime.now().isoformat()
        
        return processed
    
    def aggregate_sensor_data(
        self,
        sensor_readings: List[Dict[str, Any]],
        interval: str = '1h'
    ) -> pd.DataFrame:
        """
        Aggregate sensor data by time interval
        
        Args:
            sensor_readings: List of sensor readings
            interval: Aggregation interval (e.g., '1h', '15min', '1d')
            
        Returns:
            Aggregated dataframe
        """
        if not sensor_readings:
            return pd.DataFrame()
        
        # Convert to dataframe
        df = pd.DataFrame(sensor_readings)
        
        # Convert timestamp to datetime
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        
        # Set timestamp as index
        df.set_index('timestamp', inplace=True)
        
        # Aggregate by interval
        aggregated = df.resample(interval).agg({
            'temperature': ['mean', 'min', 'max', 'std'],
            'humidity': ['mean', 'min', 'max', 'std']
        })
        
        # Flatten column names
        aggregated.columns = ['_'.join(col).strip() for col in aggregated.columns.values]
        
        return aggregated.reset_index()
    
    def calculate_statistics(
        self,
        data: List[Dict[str, Any]],
        group_by: str = None
    ) -> Dict[str, Any]:
        """Calculate statistics from data"""
        if not data:
            return {}
        
        df = pd.DataFrame(data)
        
        stats = {
            'total_count': len(df),
            'timestamp': datetime.now().isoformat()
        }
        
        # Calculate numeric statistics
        numeric_cols = df.select_dtypes(include=[np.number]).columns
        for col in numeric_cols:
            stats[col] = {
                'mean': float(df[col].mean()),
                'median': float(df[col].median()),
                'std': float(df[col].std()),
                'min': float(df[col].min()),
                'max': float(df[col].max())
            }
        
        # Group by if specified
        if group_by and group_by in df.columns:
            stats['grouped'] = {}
            for group, group_df in df.groupby(group_by):
                stats['grouped'][str(group)] = {
                    'count': len(group_df),
                    'percentage': round((len(group_df) / len(df)) * 100, 2)
                }
        
        return stats
    
    def export_to_csv(self, data: List[Dict[str, Any]], filepath: str):
        """Export data to CSV file"""
        df = pd.DataFrame(data)
        df.to_csv(filepath, index=False)
    
    def export_to_json(self, data: List[Dict[str, Any]], filepath: str):
        """Export data to JSON file"""
        with open(filepath, 'w') as f:
            json.dump(data, f, indent=2)
    
    def export_to_excel(self, data: List[Dict[str, Any]], filepath: str):
        """Export data to Excel file"""
        df = pd.DataFrame(data)
        
        with pd.ExcelWriter(filepath, engine='openpyxl') as writer:
            df.to_excel(writer, sheet_name='Data', index=False)
            
            # Add statistics sheet
            stats = self.calculate_statistics(data)
            stats_df = pd.DataFrame([stats])
            stats_df.to_excel(writer, sheet_name='Statistics', index=False)
    
    def normalize_features(self, features: Dict[str, Any]) -> Dict[str, float]:
        """Normalize features for ML model input"""
        normalized = {}
        
        # Temperature normalization (-20 to 40°C -> 0 to 1)
        if 'storage_temp' in features:
            normalized['storage_temp'] = (features['storage_temp'] + 20) / 60
        
        # Humidity normalization (0 to 100% -> 0 to 1)
        if 'storage_humidity' in features:
            normalized['storage_humidity'] = features['storage_humidity'] / 100
        
        # pH normalization (0 to 14 -> 0 to 1)
        if 'ph_level' in features:
            normalized['ph_level'] = features['ph_level'] / 14
        
        # Moisture normalization (0 to 100% -> 0 to 1)
        if 'moisture_content' in features:
            normalized['moisture_content'] = features['moisture_content'] / 100
        
        # Quality normalization (0 to 100 -> 0 to 1)
        if 'initial_quality' in features:
            normalized['initial_quality'] = features['initial_quality'] / 100
        
        # Days normalization (log scale)
        if 'days_stored' in features:
            normalized['days_stored'] = np.log1p(features['days_stored']) / 5
        
        return normalized
    
    def denormalize_predictions(self, predictions: Dict[str, float]) -> Dict[str, float]:
        """Denormalize model predictions"""
        denormalized = {}
        
        for key, value in predictions.items():
            if key.endswith('_normalized'):
                original_key = key.replace('_normalized', '')
                denormalized[original_key] = value * 100
            else:
                denormalized[key] = value
        
        return denormalized
    
    def detect_anomalies(
        self,
        sensor_data: List[Dict[str, Any]],
        threshold: float = 3.0
    ) -> List[Dict[str, Any]]:
        """
        Detect anomalies in sensor data using statistical methods
        
        Args:
            sensor_data: List of sensor readings
            threshold: Z-score threshold for anomaly detection
            
        Returns:
            List of detected anomalies
        """
        if not sensor_data:
            return []
        
        df = pd.DataFrame(sensor_data)
        anomalies = []
        
        for column in ['temperature', 'humidity']:
            if column in df.columns:
                # Calculate z-scores
                mean = df[column].mean()
                std = df[column].std()
                
                if std > 0:
                    df[f'{column}_zscore'] = np.abs((df[column] - mean) / std)
                    
                    # Find anomalies
                    anomaly_mask = df[f'{column}_zscore'] > threshold
                    anomaly_indices = df[anomaly_mask].index
                    
                    for idx in anomaly_indices:
                        anomalies.append({
                            'index': int(idx),
                            'parameter': column,
                            'value': float(df.loc[idx, column]),
                            'zscore': float(df.loc[idx, f'{column}_zscore']),
                            'timestamp': df.loc[idx, 'timestamp'] if 'timestamp' in df.columns else None,
                            'sensor_id': df.loc[idx, 'sensor_id'] if 'sensor_id' in df.columns else None
                        })
        
        return anomalies
    
    def interpolate_missing_readings(
        self,
        sensor_data: List[Dict[str, Any]],
        method: str = 'linear'
    ) -> List[Dict[str, Any]]:
        """Interpolate missing sensor readings"""
        if not sensor_data:
            return []
        
        df = pd.DataFrame(sensor_data)
        
        # Interpolate numeric columns
        numeric_cols = df.select_dtypes(include=[np.number]).columns
        for col in numeric_cols:
            df[col] = df[col].interpolate(method=method)
        
        return df.to_dict('records')
