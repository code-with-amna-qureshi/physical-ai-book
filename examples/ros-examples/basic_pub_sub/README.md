# Basic Publisher/Subscriber Example

This example demonstrates the fundamental communication pattern in ROS 2: publisher-subscriber communication.

## Files:
- `publisher.py` - A node that publishes messages to a topic
- `subscriber.py` - A node that subscribes to the topic and processes messages
- `README.md` - This file

## Running the Example:

1. Source your ROS 2 environment:
   ```bash
   source /opt/ros/humble/setup.bash
   ```

2. Run the publisher in one terminal:
   ```bash
   python3 publisher.py
   ```

3. In another terminal, run the subscriber:
   ```bash
   python3 subscriber.py
   ```

The subscriber will receive and display messages published by the publisher.

## Key Concepts Demonstrated:

- Creating ROS 2 nodes in Python using rclpy
- Creating publishers and subscribers
- Using callback functions to process messages
- Basic message passing between nodes
- Quality of Service (QoS) settings for reliable communication