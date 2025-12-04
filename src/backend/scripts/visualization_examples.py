#!/usr/bin/env python3
"""
Unit V: Data Visualization with Matplotlib
Academic demonstration of visualization concepts from syllabus
"""

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import os
import sys
from pathlib import Path

# Add parent directory to path
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))

# Create output directory for plots
os.makedirs('visualizations', exist_ok=True)

print("=" * 70)
print("Unit V: Data Visualization with Matplotlib")
print("Generating visualizations for academic project...")
print("=" * 70)


def demo_line_plots():
    """Line plots - Basic and advanced"""
    print("\n1. Generating Line Plots...")
    
    # Simple line plot: Freshness degradation over time
    days = np.arange(0, 15)
    freshness = 100 * np.exp(-0.08 * days)
    
    plt.figure(figsize=(10, 6))
    plt.plot(days, freshness, marker='o', linestyle='-', 
             color='#1D9BF0', linewidth=2, markersize=8,
             label='Freshness Score')
    plt.xlabel('Days Stored', fontsize=12)
    plt.ylabel('Freshness Score (%)', fontsize=12)
    plt.title('Food Freshness Degradation Over Time', fontsize=14, fontweight='bold')
    plt.grid(True, alpha=0.3)
    plt.legend(fontsize=10)
    plt.ylim(0, 110)
    plt.savefig('visualizations/1_line_plot_simple.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    # Multiple lines: Comparison of different storage temperatures
    days = np.arange(0, 15)
    freshness_2c = 100 * np.exp(-0.05 * days)  # 2°C storage
    freshness_4c = 100 * np.exp(-0.08 * days)  # 4°C storage
    freshness_8c = 100 * np.exp(-0.15 * days)  # 8°C storage
    
    plt.figure(figsize=(10, 6))
    plt.plot(days, freshness_2c, marker='o', label='2°C Storage', color='#00C853', linewidth=2)
    plt.plot(days, freshness_4c, marker='s', label='4°C Storage', color='#1D9BF0', linewidth=2)
    plt.plot(days, freshness_8c, marker='^', label='8°C Storage', color='#FF6B6B', linewidth=2)
    plt.xlabel('Days Stored', fontsize=12)
    plt.ylabel('Freshness Score (%)', fontsize=12)
    plt.title('Temperature Impact on Food Freshness', fontsize=14, fontweight='bold')
    plt.grid(True, alpha=0.3)
    plt.legend(fontsize=10)
    plt.savefig('visualizations/1_line_plot_multiple.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Line plots saved")


def demo_multiple_subplots():
    """Multiple subplots in one figure"""
    print("\n2. Generating Multiple Subplots...")
    
    fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(14, 10))
    fig.suptitle('Food Safety Dashboard - Comprehensive Analysis', 
                 fontsize=16, fontweight='bold')
    
    # Subplot 1: Temperature monitoring
    hours = np.arange(0, 24)
    temps = 4 + np.random.normal(0, 0.5, 24)
    ax1.plot(hours, temps, marker='o', color='#FF6B6B', linewidth=2)
    ax1.axhline(y=8, color='orange', linestyle='--', label='Warning Threshold')
    ax1.fill_between(hours, temps, 4, alpha=0.3, color='#FF6B6B')
    ax1.set_xlabel('Hour of Day')
    ax1.set_ylabel('Temperature (°C)')
    ax1.set_title('Temperature Monitoring (24h)')
    ax1.grid(True, alpha=0.3)
    ax1.legend()
    
    # Subplot 2: Spoilage score distribution
    spoilage_scores = np.random.gamma(3, 10, 200)
    ax2.hist(spoilage_scores, bins=25, color='#FFA500', alpha=0.7, edgecolor='black')
    ax2.axvline(x=np.mean(spoilage_scores), color='red', 
                linestyle='--', linewidth=2, label=f'Mean: {np.mean(spoilage_scores):.1f}')
    ax2.set_xlabel('Spoilage Score')
    ax2.set_ylabel('Frequency')
    ax2.set_title('Spoilage Score Distribution')
    ax2.legend()
    ax2.grid(True, alpha=0.3, axis='y')
    
    # Subplot 3: Category distribution
    categories = ['Fruits', 'Vegetables', 'Dairy', 'Meat', 'Seafood', 'Bakery']
    counts = [320, 285, 210, 180, 145, 107]
    colors = ['#FF6B6B', '#00C853', '#1D9BF0', '#8B4513', '#FFA500', '#FFD700']
    bars = ax3.bar(categories, counts, color=colors, edgecolor='black', linewidth=1.5)
    ax3.set_xlabel('Food Category')
    ax3.set_ylabel('Sample Count')
    ax3.set_title('Food Categories Distribution')
    ax3.tick_params(axis='x', rotation=45)
    
    # Add value labels on bars
    for bar in bars:
        height = bar.get_height()
        ax3.text(bar.get_x() + bar.get_width()/2., height,
                f'{int(height)}', ha='center', va='bottom', fontweight='bold')
    
    # Subplot 4: Freshness status pie chart
    status_labels = ['Fresh', 'Good', 'At Risk', 'Spoiled']
    status_counts = [892, 245, 110, 0]
    status_colors = ['#00C853', '#1D9BF0', '#FFA500', '#FF6B6B']
    explode = (0.1, 0, 0, 0)  # Emphasize 'Fresh'
    
    ax4.pie(status_counts, labels=status_labels, autopct='%1.1f%%',
            colors=status_colors, explode=explode, shadow=True, startangle=90)
    ax4.set_title('Current Freshness Status')
    
    plt.tight_layout()
    plt.savefig('visualizations/2_subplots_dashboard.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Multiple subplots saved")


def demo_histograms():
    """Histogram demonstrations"""
    print("\n3. Generating Histograms...")
    
    # Generate sample data: storage temperatures
    np.random.seed(42)
    temperatures = np.random.normal(4.5, 1.5, 500)
    
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 5))
    
    # Basic histogram
    ax1.hist(temperatures, bins=30, color='#1D9BF0', alpha=0.7, edgecolor='black')
    ax1.axvline(x=np.mean(temperatures), color='red', 
                linestyle='--', linewidth=2, label=f'Mean: {np.mean(temperatures):.2f}°C')
    ax1.axvline(x=np.median(temperatures), color='green', 
                linestyle='--', linewidth=2, label=f'Median: {np.median(temperatures):.2f}°C')
    ax1.set_xlabel('Temperature (°C)', fontsize=12)
    ax1.set_ylabel('Frequency', fontsize=12)
    ax1.set_title('Storage Temperature Distribution', fontsize=14, fontweight='bold')
    ax1.legend()
    ax1.grid(True, alpha=0.3, axis='y')
    
    # Histogram with density
    ax2.hist(temperatures, bins=30, density=True, color='#13DAC6', 
             alpha=0.7, edgecolor='black', label='Data')
    
    # Add normal distribution curve
    mu, sigma = np.mean(temperatures), np.std(temperatures)
    x = np.linspace(temperatures.min(), temperatures.max(), 100)
    ax2.plot(x, 1/(sigma * np.sqrt(2 * np.pi)) * np.exp(-0.5 * ((x - mu) / sigma)**2),
             color='red', linewidth=2, label='Normal Distribution')
    ax2.set_xlabel('Temperature (°C)', fontsize=12)
    ax2.set_ylabel('Probability Density', fontsize=12)
    ax2.set_title('Temperature Distribution with Normal Curve', fontsize=14, fontweight='bold')
    ax2.legend()
    ax2.grid(True, alpha=0.3, axis='y')
    
    plt.tight_layout()
    plt.savefig('visualizations/3_histograms.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Histograms saved")


def demo_bar_charts():
    """Bar chart demonstrations"""
    print("\n4. Generating Bar Charts...")
    
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 6))
    
    # Vertical bar chart: Packaging types
    packaging = ['Open', 'Wrapped', 'Sealed', 'Vacuum', 'Modified\nAtmosphere']
    shelf_life = [3.5, 5.6, 8.4, 12.6, 15.4]
    colors = ['#FF6B6B', '#FFA500', '#00C853', '#1D9BF0', '#13DAC6']
    
    bars1 = ax1.bar(packaging, shelf_life, color=colors, edgecolor='black', linewidth=1.5)
    ax1.set_ylabel('Average Shelf Life (days)', fontsize=12)
    ax1.set_title('Packaging Impact on Shelf Life', fontsize=14, fontweight='bold')
    ax1.set_ylim(0, max(shelf_life) + 2)
    
    # Add value labels
    for bar in bars1:
        height = bar.get_height()
        ax1.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.1f}', ha='center', va='bottom', fontweight='bold')
    
    # Horizontal bar chart: Food categories by risk level
    categories = ['Seafood', 'Meat', 'Dairy', 'Vegetables', 'Fruits', 'Bakery']
    risk_scores = [85, 72, 58, 45, 35, 28]
    colors_risk = ['#FF6B6B' if x > 70 else '#FFA500' if x > 50 else '#00C853' 
                   for x in risk_scores]
    
    bars2 = ax2.barh(categories, risk_scores, color=colors_risk, 
                     edgecolor='black', linewidth=1.5)
    ax2.set_xlabel('Average Risk Score', fontsize=12)
    ax2.set_title('Food Categories by Spoilage Risk', fontsize=14, fontweight='bold')
    ax2.set_xlim(0, 100)
    
    # Add value labels
    for i, (bar, score) in enumerate(zip(bars2, risk_scores)):
        ax2.text(score + 2, i, f'{score}', va='center', fontweight='bold')
    
    plt.tight_layout()
    plt.savefig('visualizations/4_bar_charts.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Bar charts saved")


def demo_pie_charts():
    """Pie chart demonstrations"""
    print("\n5. Generating Pie Charts...")
    
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 6))
    
    # Basic pie chart: Storage locations
    locations = ['Cold Storage A', 'Cold Storage B', 'Refrigerator 1', 
                'Refrigerator 2', 'Freezer', 'Display Case']
    counts = [320, 285, 210, 180, 145, 107]
    colors = ['#1D9BF0', '#13DAC6', '#00C853', '#FFA500', '#FF6B6B', '#9C27B0']
    explode = (0.1, 0, 0, 0, 0, 0)  # Emphasize largest
    
    ax1.pie(counts, labels=locations, autopct='%1.1f%%', colors=colors,
            explode=explode, shadow=True, startangle=90)
    ax1.set_title('Sample Distribution by Storage Location', 
                  fontsize=14, fontweight='bold')
    
    # Donut pie chart: Freshness status
    status = ['Fresh\n(>80%)', 'Good\n(60-80%)', 'Fair\n(40-60%)', 
             'At Risk\n(20-40%)', 'Spoiled\n(<20%)']
    status_counts = [892, 245, 110, 0, 0]
    status_colors = ['#00C853', '#1D9BF0', '#FFA500', '#FF6B6B', '#8B0000']
    
    wedges, texts, autotexts = ax2.pie(status_counts, labels=status, autopct='%1.1f%%',
                                        colors=status_colors, startangle=90,
                                        wedgeprops=dict(width=0.5, edgecolor='white', linewidth=2))
    
    # Make percentage text bold
    for autotext in autotexts:
        autotext.set_color('white')
        autotext.set_fontweight('bold')
        autotext.set_fontsize(10)
    
    ax2.set_title('Current Freshness Status Distribution', 
                  fontsize=14, fontweight='bold')
    
    plt.tight_layout()
    plt.savefig('visualizations/5_pie_charts.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Pie charts saved")


def demo_advanced_plots():
    """Advanced plotting techniques"""
    print("\n6. Generating Advanced Plots...")
    
    fig = plt.figure(figsize=(16, 10))
    
    # 1. Scatter plot with color mapping
    ax1 = plt.subplot(2, 3, 1)
    temps = np.random.uniform(2, 10, 150)
    days = np.random.randint(0, 15, 150)
    spoilage = temps * 4 + days * 2.5 + np.random.normal(0, 5, 150)
    
    scatter = ax1.scatter(temps, days, c=spoilage, cmap='RdYlGn_r', 
                         s=100, alpha=0.6, edgecolors='black', linewidth=0.5)
    plt.colorbar(scatter, ax=ax1, label='Spoilage Score')
    ax1.set_xlabel('Temperature (°C)')
    ax1.set_ylabel('Days Stored')
    ax1.set_title('Spoilage Analysis: Temp vs Time')
    ax1.grid(True, alpha=0.3)
    
    # 2. Area plot: Sensor readings over time
    ax2 = plt.subplot(2, 3, 2)
    hours = np.arange(0, 48)
    sensor1 = 4 + np.sin(hours / 6) + np.random.normal(0, 0.2, 48)
    sensor2 = 4.5 + np.sin(hours / 6 + 1) + np.random.normal(0, 0.2, 48)
    sensor3 = 4.2 + np.sin(hours / 6 + 2) + np.random.normal(0, 0.2, 48)
    
    ax2.fill_between(hours, sensor1, alpha=0.3, color='#1D9BF0', label='Sensor 1')
    ax2.fill_between(hours, sensor2, alpha=0.3, color='#13DAC6', label='Sensor 2')
    ax2.fill_between(hours, sensor3, alpha=0.3, color='#00C853', label='Sensor 3')
    ax2.plot(hours, sensor1, color='#1D9BF0', linewidth=2)
    ax2.plot(hours, sensor2, color='#13DAC6', linewidth=2)
    ax2.plot(hours, sensor3, color='#00C853', linewidth=2)
    ax2.set_xlabel('Time (hours)')
    ax2.set_ylabel('Temperature (°C)')
    ax2.set_title('Multi-Sensor Temperature Monitoring')
    ax2.legend()
    ax2.grid(True, alpha=0.3)
    
    # 3. Box plot: Temperature by location
    ax3 = plt.subplot(2, 3, 3)
    data_locations = [
        np.random.normal(3.5, 0.5, 100),  # Cold Storage A
        np.random.normal(4.0, 0.6, 100),  # Cold Storage B
        np.random.normal(5.0, 1.0, 100),  # Refrigerator 1
        np.random.normal(-18, 2, 100)     # Freezer
    ]
    
    bp = ax3.boxplot(data_locations, labels=['Cold A', 'Cold B', 'Refrig', 'Freezer'],
                     patch_artist=True, notch=True)
    colors_box = ['#1D9BF0', '#13DAC6', '#00C853', '#FF6B6B']
    for patch, color in zip(bp['boxes'], colors_box):
        patch.set_facecolor(color)
        patch.set_alpha(0.7)
    
    ax3.set_ylabel('Temperature (°C)')
    ax3.set_title('Temperature Distribution by Location')
    ax3.grid(True, alpha=0.3, axis='y')
    
    # 4. Stacked bar chart: Status over time
    ax4 = plt.subplot(2, 3, 4)
    weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4']
    fresh = [900, 895, 892, 888]
    at_risk = [230, 240, 245, 250]
    spoiled = [100, 105, 110, 112]
    
    ax4.bar(weeks, fresh, label='Fresh', color='#00C853', edgecolor='black')
    ax4.bar(weeks, at_risk, bottom=fresh, label='At Risk', 
           color='#FFA500', edgecolor='black')
    ax4.bar(weeks, spoiled, bottom=np.array(fresh) + np.array(at_risk),
           label='Spoiled', color='#FF6B6B', edgecolor='black')
    
    ax4.set_ylabel('Sample Count')
    ax4.set_title('Status Trends Over Time')
    ax4.legend()
    ax4.grid(True, alpha=0.3, axis='y')
    
    # 5. Microbial growth curve
    ax5 = plt.subplot(2, 3, 5)
    days_growth = np.linspace(0, 14, 100)
    K = 100
    N0 = 1
    r = 0.3
    growth = K / (1 + ((K - N0) / N0) * np.exp(-r * days_growth))
    
    ax5.plot(days_growth, growth, linewidth=3, color='#1D9BF0', label='Growth Curve')
    ax5.axhline(y=60, color='orange', linestyle='--', linewidth=2, label='Warning Level')
    ax5.axhline(y=80, color='red', linestyle='--', linewidth=2, label='Danger Level')
    ax5.fill_between(days_growth, 0, growth, alpha=0.2, color='#1D9BF0')
    
    ax5.set_xlabel('Days')
    ax5.set_ylabel('Microbial Load (%)')
    ax5.set_title('Logistic Microbial Growth Model')
    ax5.legend()
    ax5.grid(True, alpha=0.3)
    
    # 6. Quality degradation curves
    ax6 = plt.subplot(2, 3, 6)
    days_quality = np.arange(0, 15)
    quality_2c = 100 * np.exp(-0.03 * days_quality)
    quality_4c = 100 * np.exp(-0.05 * days_quality)
    quality_8c = 100 * np.exp(-0.10 * days_quality)
    
    ax6.plot(days_quality, quality_2c, marker='o', linewidth=2, 
            label='2°C', color='#00C853')
    ax6.plot(days_quality, quality_4c, marker='s', linewidth=2, 
            label='4°C', color='#1D9BF0')
    ax6.plot(days_quality, quality_8c, marker='^', linewidth=2, 
            label='8°C', color='#FF6B6B')
    ax6.axhline(y=60, color='gray', linestyle=':', alpha=0.7, label='Acceptable Quality')
    
    ax6.set_xlabel('Days Stored')
    ax6.set_ylabel('Quality Score (%)')
    ax6.set_title('Exponential Quality Degradation')
    ax6.legend()
    ax6.grid(True, alpha=0.3)
    
    plt.suptitle('Advanced Visualization Techniques - Academic Demonstration',
                fontsize=16, fontweight='bold', y=0.995)
    plt.tight_layout()
    plt.savefig('visualizations/6_advanced_plots.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Advanced plots saved")


def demo_pandas_visualization():
    """Visualization using Pandas and Matplotlib"""
    print("\n7. Generating Pandas + Matplotlib Plots...")
    
    # Create sample DataFrame
    data = {
        'Category': ['Fruits'] * 30 + ['Vegetables'] * 30 + ['Dairy'] * 30 + ['Meat'] * 30,
        'Temperature': np.concatenate([
            np.random.normal(4.5, 1, 30),
            np.random.normal(4.0, 1, 30),
            np.random.normal(3.5, 0.8, 30),
            np.random.normal(2.5, 0.8, 30)
        ]),
        'Days_Stored': np.random.randint(0, 15, 120),
        'Freshness': np.random.uniform(40, 100, 120)
    }
    df = pd.DataFrame(data)
    
    fig, ((ax1, ax2), (ax3, ax4)) = plt.subplots(2, 2, figsize=(14, 10))
    
    # 1. Pandas bar plot
    category_means = df.groupby('Category')['Freshness'].mean()
    category_means.plot(kind='bar', ax=ax1, color=['#FF6B6B', '#00C853', '#1D9BF0', '#8B4513'],
                       edgecolor='black', linewidth=1.5)
    ax1.set_title('Average Freshness by Category', fontsize=14, fontweight='bold')
    ax1.set_ylabel('Freshness Score (%)')
    ax1.set_xlabel('Category')
    ax1.tick_params(axis='x', rotation=45)
    ax1.grid(True, alpha=0.3, axis='y')
    
    # 2. Pandas histogram
    df['Temperature'].plot(kind='hist', ax=ax2, bins=20, color='#13DAC6',
                          alpha=0.7, edgecolor='black')
    ax2.set_title('Temperature Distribution', fontsize=14, fontweight='bold')
    ax2.set_xlabel('Temperature (°C)')
    ax2.set_ylabel('Frequency')
    ax2.grid(True, alpha=0.3, axis='y')
    
    # 3. Pandas box plot
    df.boxplot(column='Days_Stored', by='Category', ax=ax3, 
              patch_artist=True, grid=False)
    ax3.set_title('Days Stored Distribution by Category', fontsize=14, fontweight='bold')
    ax3.set_xlabel('Category')
    ax3.set_ylabel('Days Stored')
    plt.sca(ax3)
    plt.xticks(rotation=45)
    
    # 4. Pandas scatter with regression
    for category, color in zip(['Fruits', 'Vegetables', 'Dairy', 'Meat'],
                               ['#FF6B6B', '#00C853', '#1D9BF0', '#8B4513']):
        cat_data = df[df['Category'] == category]
        ax4.scatter(cat_data['Days_Stored'], cat_data['Freshness'],
                   label=category, alpha=0.6, s=50, color=color, edgecolors='black')
    
    ax4.set_xlabel('Days Stored')
    ax4.set_ylabel('Freshness Score (%)')
    ax4.set_title('Freshness vs Storage Time by Category', fontsize=14, fontweight='bold')
    ax4.legend()
    ax4.grid(True, alpha=0.3)
    
    plt.suptitle('Pandas + Matplotlib Integration', fontsize=16, fontweight='bold', y=0.995)
    plt.tight_layout()
    plt.savefig('visualizations/7_pandas_matplotlib.png', dpi=300, bbox_inches='tight')
    plt.close()
    
    print("   ✓ Pandas + Matplotlib plots saved")


def main():
    """Main function to generate all visualizations"""
    try:
        demo_line_plots()
        demo_multiple_subplots()
        demo_histograms()
        demo_bar_charts()
        demo_pie_charts()
        demo_advanced_plots()
        demo_pandas_visualization()
        
        print("\n" + "=" * 70)
        print("✓ All visualizations generated successfully!")
        print("=" * 70)
        print("\nGenerated files in 'visualizations/' directory:")
        print("  1. 1_line_plot_simple.png")
        print("  2. 1_line_plot_multiple.png")
        print("  3. 2_subplots_dashboard.png")
        print("  4. 3_histograms.png")
        print("  5. 4_bar_charts.png")
        print("  6. 5_pie_charts.png")
        print("  7. 6_advanced_plots.png")
        print("  8. 7_pandas_matplotlib.png")
        print("\nThese visualizations demonstrate all concepts from Unit V:")
        print("  ✓ Line plots")
        print("  ✓ Multiple subplots in one figure")
        print("  ✓ Histograms")
        print("  ✓ Bar charts (vertical and horizontal)")
        print("  ✓ Pie charts (regular and donut)")
        print("  ✓ Advanced plots (scatter, area, box, stacked bar)")
        print("  ✓ Pandas integration with Matplotlib")
        print()
        
    except Exception as e:
        print(f"\n✗ Error generating visualizations: {str(e)}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == '__main__':
    main()
