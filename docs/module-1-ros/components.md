# ROS 2 Components Entity Documentation

This document describes the ROS 2 components following the data model specification.

## Component: Node

**Component Type**: node
**Purpose**: Fundamental computational unit in ROS 2 that performs specific tasks
**Message Type**: N/A (container for publishers, subscribers, services)
**Example Usage**: Sensor processing nodes, actuator control nodes, algorithm implementations

### Characteristics:
- Encapsulates ROS 2 functionality (publishers, subscribers, services, etc.)
- Provides a namespace for parameters and logging
- Implements a specific function within the robot system
- Communicates with other nodes through topics, services, and actions

## Component: Topic

**Component Type**: topic
**Purpose**: Asynchronous message passing between nodes
**Message Type**: Any ROS 2 message type (e.g., sensor_msgs/Image, geometry_msgs/Twist)
**Example Usage**: Streaming sensor data, motor commands, navigation goals

### Characteristics:
- Enables publisher-subscriber communication pattern
- Supports multiple publishers and subscribers on the same topic
- Configurable Quality of Service (QoS) settings
- Unidirectional data flow from publishers to subscribers

## Component: Service

**Component Type**: service
**Purpose**: Synchronous request/response communication between nodes
**Message Type**: Service definition with request and response types
**Example Usage**: Robot movement commands, parameter configuration, sensor calibration

### Characteristics:
- Request-response communication pattern
- Blocking call until response is received
- Suitable for operations that require a response before proceeding
- Consists of a request message type and a response message type

## Component: Action

**Component Type**: action
**Purpose**: Long-running tasks with feedback and goal preemption
**Message Type**: Action definition with goal, feedback, and result types
**Example Usage**: Navigation to distant goals, manipulation tasks, calibration sequences

### Characteristics:
- Handles long-running operations
- Provides feedback during execution
- Supports goal preemption (canceling ongoing actions)
- Includes goal, feedback, and result message types

## Component: Publisher

**Component Type**: node
**Purpose**: Sends messages to a specific topic
**Message Type**: Specific ROS 2 message type
**Example Usage**: Publishing sensor readings, robot state, processed data

### Characteristics:
- Associated with a specific topic and message type
- Part of a node's functionality
- Can configure Quality of Service settings
- Multiple publishers can exist for the same topic

## Component: Subscriber

**Component Type**: node
**Purpose**: Receives messages from a specific topic
**Message Type**: Specific ROS 2 message type
**Example Usage**: Receiving sensor data, robot commands, navigation goals

### Characteristics:
- Associated with a specific topic and message type
- Part of a node's functionality
- Processes incoming messages via callback functions
- Can configure Quality of Service settings

## Component: Service Server

**Component Type**: node
**Purpose**: Provides service functionality that other nodes can call
**Message Type**: Service request and response types
**Example Usage**: Implementing move commands, configuration services, diagnostics

### Characteristics:
- Part of a node's functionality
- Implements service callback functions
- Handles incoming service requests
- Sends responses back to service clients

## Component: Service Client

**Component Type**: node
**Purpose**: Calls services provided by service servers
**Message Type**: Service request and response types
**Example Usage**: Requesting robot movement, configuring parameters, requesting diagnostics

### Characteristics:
- Part of a node's functionality
- Makes blocking calls to services
- Waits for service responses
- Associated with a specific service name and type

## Component: Action Server

**Component Type**: node
**Purpose**: Implements action functionality for other nodes to use
**Message Type**: Action goal, feedback, and result types
**Example Usage**: Implementing navigation actions, manipulation actions, calibration actions

### Characteristics:
- Part of a node's functionality
- Handles action goals, sends feedback, and provides results
- Supports goal preemption
- Implements action callback functions

## Component: Action Client

**Component Type**: node
**Purpose**: Uses action functionality provided by action servers
**Message Type**: Action goal, feedback, and result types
**Example Usage**: Requesting navigation to a goal, requesting manipulation actions

### Characteristics:
- Part of a node's functionality
- Sends action goals and receives feedback
- Can cancel ongoing actions
- Monitors action execution to completion

## Component: Parameter

**Component Type**: node
**Purpose**: Configuration values for nodes and systems
**Message Type**: N/A (various primitive types)
**Example Usage**: Robot dimensions, controller gains, sensor offsets

### Characteristics:
- Provides runtime configuration
- Can be set at launch time or during execution
- Supports various data types (int, float, string, bool, lists)
- Enables reconfiguration without code changes

## Component: Timer

**Component Type**: node
**Purpose**: Executes callbacks at specific intervals
**Message Type**: N/A
**Example Usage**: Periodic sensor reading, control loop execution, data logging

### Characteristics:
- Part of a node's functionality
- Executes callbacks at regular or irregular intervals
- Used for time-based operations
- Provides precise timing for control applications

## Component: TF Transform

**Component Type**: node
**Purpose**: Maintains coordinate frame relationships
**Message Type**: tf2_msgs/TFMessage
**Example Usage**: Robot localization, sensor data transformation, navigation

### Characteristics:
- Represents relationships between coordinate frames
- Provides transformation between any two frames in the system
- Essential for 3D navigation and mapping
- Maintains transform history for time-based queries

## Summary

These components form the foundation of the ROS 2 communication system. Each component serves a specific purpose in the robot's architecture, enabling modular and distributed robot software development. Understanding the relationships and appropriate use cases for each component is crucial for effective ROS 2 system design.