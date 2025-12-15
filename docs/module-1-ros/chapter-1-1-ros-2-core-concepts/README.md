# ROS 2 Core Concepts

ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It's a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

## What is ROS 2?

ROS 2 is the next generation of the Robot Operating System, designed to address limitations of the original ROS system and to provide:

- **Real-time support**: For time-critical applications
- **Deterministic behavior**: Predictable performance characteristics
- **Improved security**: Built-in security features
- **Better multi-robot systems**: Coordination of multiple robots
- **Cross-platform compatibility**: Windows, Linux, and macOS support
- **Commercial product readiness**: Production-grade features and support

## Core Concepts

### Nodes
A node is a process that performs computation. Nodes are the fundamental building blocks of a ROS-based system. In ROS 2, nodes are designed to be lightweight and can be easily created and destroyed as needed for robotic applications.

### Topics and Messages
Topics enable asynchronous message passing between nodes. A node can publish messages to a topic, and other nodes can subscribe to that topic to receive messages. This creates a communication mechanism that allows for loose coupling between nodes.

### Services
Services provide synchronous request/response communication between nodes. A service client sends a request to a service server and waits for a response. Services are appropriate for tasks that require a response before the client can proceed.

### Actions
Actions are used for long-running tasks that need to provide feedback during execution and support goal preemption. An action client sends a goal to an action server, receives feedback during execution, and eventually receives a result.

### Packages
Packages are the software containers in ROS. Each package can contain libraries, executables, scripts, or other artifacts. Packages provide a way to organize and distribute ROS software.

## Communication Patterns

### Publisher-Subscriber (Topics)
The most common communication pattern, suitable for streaming data like sensor readings or motor commands.

### Client-Server (Services)
Used for tasks that require a response, like asking a robot to move to a specific location.

### Action Client-Server (Actions)
Used for long-running tasks that need feedback, like navigation to a distant goal.

## Middleware and DDS

ROS 2 uses DDS (Data Distribution Service) as its middleware, which provides:

- **Discovery**: Automatic detection of nodes
- **Transport**: Delivery of messages
- **Quality of Service (QoS)**: Configurable reliability and performance settings

## Quality of Service (QoS)

QoS settings allow fine-tuning of communication behavior between nodes:

- **Reliability**: Reliable (all messages delivered) vs Best Effort (some messages may be lost)
- **Durability**: Keep last message for new subscribers vs Volatile (no historical messages)
- **History**: Number of samples to keep in memory

## Example: Simple Publisher-Subscriber Pattern

```
Node A (Publisher) → Topic → Node B (Subscriber)
    ↓                     ↓               ↓
Sensor Reading      /sensor_data    Data Processing
```

Node A reads sensor data and publishes it to the `/sensor_data` topic. Node B subscribes to `/sensor_data` and processes the information. This pattern allows for loose coupling - Node A doesn't need to know about Node B and vice versa.

## ROS 2 Architecture

ROS 2 uses a distributed architecture where nodes can run on different machines. Communication is achieved through DDS implementations which handle message passing across the network.

## Tools

ROS 2 includes various tools for debugging and visualization:

- `ros2 run`: Execute a node
- `ros2 topic`: Inspect and interact with topics
- `ros2 service`: Work with services
- `rqt`: Graphical user interface for ROS
- `rviz2`: 3D visualization tool for robot sensors and data

## Summary

Understanding these core concepts is essential for developing robotic applications with ROS 2. The modular architecture with nodes, topics, services, and actions provides a flexible framework for creating complex robotic behaviors while maintaining clean separation between components.