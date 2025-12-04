"""
Input validation utilities
"""

from typing import Dict, Any


def validate_food_input(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Validate food sample input data
    
    Args:
        data: Input data dictionary
        
    Returns:
        Dictionary with validation result
    """
    errors = []
    
    # Required fields
    required_fields = ['food_category', 'item_name']
    for field in required_fields:
        if field not in data or not data[field]:
            errors.append(f"Missing required field: {field}")
    
    # Validate temperature
    if 'storage_temp' in data:
        temp = data['storage_temp']
        try:
            temp = float(temp)
            if temp < -30 or temp > 50:
                errors.append("Temperature must be between -30°C and 50°C")
        except (ValueError, TypeError):
            errors.append("Temperature must be a valid number")
    
    # Validate humidity
    if 'storage_humidity' in data:
        humidity = data['storage_humidity']
        try:
            humidity = float(humidity)
            if humidity < 0 or humidity > 100:
                errors.append("Humidity must be between 0% and 100%")
        except (ValueError, TypeError):
            errors.append("Humidity must be a valid number")
    
    # Validate pH
    if 'ph_level' in data:
        ph = data['ph_level']
        try:
            ph = float(ph)
            if ph < 0 or ph > 14:
                errors.append("pH must be between 0 and 14")
        except (ValueError, TypeError):
            errors.append("pH must be a valid number")
    
    # Validate moisture content
    if 'moisture_content' in data:
        moisture = data['moisture_content']
        try:
            moisture = float(moisture)
            if moisture < 0 or moisture > 100:
                errors.append("Moisture content must be between 0% and 100%")
        except (ValueError, TypeError):
            errors.append("Moisture content must be a valid number")
    
    # Validate days stored
    if 'days_stored' in data:
        days = data['days_stored']
        try:
            days = int(days)
            if days < 0:
                errors.append("Days stored cannot be negative")
        except (ValueError, TypeError):
            errors.append("Days stored must be a valid integer")
    
    # Validate initial quality
    if 'initial_quality' in data:
        quality = data['initial_quality']
        try:
            quality = float(quality)
            if quality < 0 or quality > 100:
                errors.append("Initial quality must be between 0 and 100")
        except (ValueError, TypeError):
            errors.append("Initial quality must be a valid number")
    
    # Validate packaging type
    valid_packaging = ['open', 'wrapped', 'sealed', 'vacuum', 'modified_atmosphere']
    if 'packaging_type' in data:
        if data['packaging_type'] not in valid_packaging:
            errors.append(f"Packaging type must be one of: {', '.join(valid_packaging)}")
    
    if errors:
        return {
            'valid': False,
            'message': '; '.join(errors),
            'errors': errors
        }
    
    return {
        'valid': True,
        'message': 'Validation successful'
    }


def validate_sensor_data(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Validate sensor reading data
    
    Args:
        data: Sensor data dictionary
        
    Returns:
        Dictionary with validation result
    """
    errors = []
    
    # Required fields
    required_fields = ['sensor_id', 'temperature', 'humidity', 'location']
    for field in required_fields:
        if field not in data:
            errors.append(f"Missing required field: {field}")
    
    # Validate temperature
    if 'temperature' in data:
        temp = data['temperature']
        try:
            temp = float(temp)
            if temp < -50 or temp > 60:
                errors.append("Temperature reading out of valid range (-50°C to 60°C)")
        except (ValueError, TypeError):
            errors.append("Temperature must be a valid number")
    
    # Validate humidity
    if 'humidity' in data:
        humidity = data['humidity']
        try:
            humidity = float(humidity)
            if humidity < 0 or humidity > 100:
                errors.append("Humidity must be between 0% and 100%")
        except (ValueError, TypeError):
            errors.append("Humidity must be a valid number")
    
    # Validate sensor_id
    if 'sensor_id' in data:
        if not isinstance(data['sensor_id'], (str, int)):
            errors.append("Sensor ID must be a string or integer")
    
    # Validate location
    if 'location' in data:
        if not isinstance(data['location'], str) or not data['location']:
            errors.append("Location must be a non-empty string")
    
    if errors:
        return {
            'valid': False,
            'message': '; '.join(errors),
            'errors': errors
        }
    
    return {
        'valid': True,
        'message': 'Validation successful'
    }


def validate_date_range(start_date: str, end_date: str) -> Dict[str, Any]:
    """
    Validate date range
    
    Args:
        start_date: Start date string (YYYY-MM-DD)
        end_date: End date string (YYYY-MM-DD)
        
    Returns:
        Dictionary with validation result
    """
    from datetime import datetime
    
    errors = []
    
    try:
        start = datetime.strptime(start_date, '%Y-%m-%d')
        end = datetime.strptime(end_date, '%Y-%m-%d')
        
        if start > end:
            errors.append("Start date must be before end date")
        
        if start > datetime.now():
            errors.append("Start date cannot be in the future")
            
    except ValueError as e:
        errors.append(f"Invalid date format: {str(e)}")
    
    if errors:
        return {
            'valid': False,
            'message': '; '.join(errors),
            'errors': errors
        }
    
    return {
        'valid': True,
        'message': 'Validation successful'
    }


def validate_report_parameters(params: Dict[str, Any]) -> Dict[str, Any]:
    """
    Validate report generation parameters
    
    Args:
        params: Report parameters
        
    Returns:
        Dictionary with validation result
    """
    errors = []
    
    # Validate report type
    valid_types = ['summary', 'detailed', 'predictions', 'sensors', 'alerts']
    if 'report_type' in params:
        if params['report_type'] not in valid_types:
            errors.append(f"Report type must be one of: {', '.join(valid_types)}")
    
    # Validate format
    valid_formats = ['pdf', 'csv', 'xlsx', 'json']
    if 'format' in params:
        if params['format'] not in valid_formats:
            errors.append(f"Format must be one of: {', '.join(valid_formats)}")
    
    # Validate date range if present
    if 'date_range' in params and isinstance(params['date_range'], dict):
        if 'start_date' in params['date_range'] and 'end_date' in params['date_range']:
            date_validation = validate_date_range(
                params['date_range']['start_date'],
                params['date_range']['end_date']
            )
            if not date_validation['valid']:
                errors.extend(date_validation['errors'])
    
    if errors:
        return {
            'valid': False,
            'message': '; '.join(errors),
            'errors': errors
        }
    
    return {
        'valid': True,
        'message': 'Validation successful'
    }


def sanitize_input(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Sanitize input data to prevent injection attacks
    
    Args:
        data: Input data dictionary
        
    Returns:
        Sanitized data dictionary
    """
    import html
    
    sanitized = {}
    
    for key, value in data.items():
        if isinstance(value, str):
            # Escape HTML characters
            sanitized[key] = html.escape(value)
        elif isinstance(value, dict):
            # Recursively sanitize nested dictionaries
            sanitized[key] = sanitize_input(value)
        elif isinstance(value, list):
            # Sanitize list items
            sanitized[key] = [
                html.escape(item) if isinstance(item, str) else item
                for item in value
            ]
        else:
            sanitized[key] = value
    
    return sanitized
