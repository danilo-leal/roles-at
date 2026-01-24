# Demonstrative Python Code: Data Processing and Analysis System


class DataProcessor:
    """A class for processing and analyzing data with various operations."""

    def __init__(self, data=None):
        self.data = data if data is not None else []
        self.results = {}

    def load_data(self, items):
        """Load data into the processor."""
        self.data.extend(items)
        print(f"Loaded {len(items)} items. Total items: {len(self.data)}")

    def filter_data(self, condition):
        """Filter data based on a condition function."""
        filtered = [item for item in self.data if condition(item)]
        print(f"Filtered data: {len(filtered)} items match the condition")
        return filtered

    def transform_data(self, transformation):
        """Apply a transformation function to all data items."""
        transformed = [transformation(item) for item in self.data]
        return transformed

    def calculate_statistics(self):
        """Calculate basic statistics for numeric data."""
        if not self.data:
            return {"error": "No data available"}

        try:
            numeric_data = [float(x) for x in self.data]
            stats = {
                "count": len(numeric_data),
                "sum": sum(numeric_data),
                "mean": sum(numeric_data) / len(numeric_data),
                "min": min(numeric_data),
                "max": max(numeric_data),
            }
            self.results["statistics"] = stats
            return stats
        except (ValueError, TypeError):
            return {"error": "Data is not numeric"}

    def group_by(self, key_func):
        """Group data items by a key function."""
        groups = {}
        for item in self.data:
            key = key_func(item)
            if key not in groups:
                groups[key] = []
            groups[key].append(item)
        return groups


def demonstrate_data_processing():
    """Demonstrate the data processing capabilities."""
    print("=" * 60)
    print("Data Processing Demonstration")
    print("=" * 60)

    # Create processor and load sample data
    processor = DataProcessor()
    sample_data = [10, 25, 30, 15, 40, 35, 20, 50, 45, 55]
    processor.load_data(sample_data)

    # Calculate statistics
    print("\nCalculating statistics...")
    stats = processor.calculate_statistics()
    for key, value in stats.items():
        print(f"  {key}: {value}")

    # Filter data
    print("\nFiltering data (values > 30)...")
    filtered = processor.filter_data(lambda x: x > 30)
    print(f"  Results: {filtered}")

    # Transform data
    print("\nTransforming data (multiply by 2)...")
    transformed = processor.transform_data(lambda x: x * 2)
    print(f"  First 5 results: {transformed[:5]}")

    # Group data
    print("\nGrouping data by range...")
    groups = processor.group_by(lambda x: "low" if x < 30 else "high")
    for group_name, items in groups.items():
        print(f"  {group_name}: {items}")

    print("\n" + "=" * 60)
    print("Demonstration complete!")
    print("=" * 60)


# Example usage with dictionary data
def process_user_data():
    """Process a list of user dictionaries."""
    users = [
        {"name": "Alice", "age": 30, "score": 85},
        {"name": "Bob", "age": 25, "score": 92},
        {"name": "Charlie", "age": 35, "score": 78},
        {"name": "Diana", "age": 28, "score": 95},
        {"name": "Eve", "age": 32, "score": 88},
    ]

    print("\nProcessing user data...")

    # Find users with high scores
    high_performers = [u for u in users if u["score"] > 85]
    print(f"High performers (score > 85): {[u['name'] for u in high_performers]}")

    # Calculate average age
    avg_age = sum(u["age"] for u in users) / len(users)
    print(f"Average age: {avg_age:.1f}")

    # Sort by score
    sorted_users = sorted(users, key=lambda u: u["score"], reverse=True)
    print(
        f"Top scorer: {sorted_users[0]['name']} with {sorted_users[0]['score']} points"
    )


# Run demonstrations if this module is executed directly
if __name__ == "__main__":
    demonstrate_data_processing()
    process_user_data()
