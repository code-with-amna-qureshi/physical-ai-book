# Data Model: Physical AI & Humanoid Robotics Book

## Physical AI Concepts Entity
- **Name**: Physical AI Concepts
- **Attributes**: 
  - Concept Name (string)
  - Definition (text)
  - Importance Level (enum: foundational, important, advanced)
  - Prerequisites (list of other concepts)
- **Relationships**: Connected to other concepts through prerequisite dependencies
- **Validation rules**: Must have clear definition and specified importance level

## ROS 2 Components Entity
- **Name**: ROS 2 Components
- **Attributes**:
  - Component Type (enum: node, topic, service, action)
  - Name (string)
  - Purpose (text)
  - Message Type (string)
  - Example Usage (text)
- **Relationships**: Nodes publish/subscribe to topics; services provide functionality; actions handle long-running tasks
- **Validation rules**: Component type must be valid; name must follow ROS 2 naming conventions

## Robot Models Entity
- **Name**: Robot Models
- **Attributes**:
  - Model Format (enum: URDF, xacro, USD)
  - Joint Structure (list of joint definitions)
  - Link Properties (list of link definitions)
  - Controller Config (configuration file content)
  - Visual Properties (meshes, colors, materials)
- **Relationships**: Connected to simulation environments where they're instantiated
- **Validation rules**: Must have valid syntax per format; joints must connect to valid links

## Simulation Environments Entity
- **Name**: Simulation Environments
- **Attributes**:
  - Environment Type (enum: Gazebo, Isaac Sim, Unity)
  - Physics Parameters (gravity, friction, etc.)
  - Scene Description (world file content)
  - Sensor Configurations (list of sensor properties)
  - Object Models (list of objects in environment)
- **Relationships**: Contains robot models for simulation
- **Validation rules**: Must have valid world file syntax; physics parameters within realistic ranges

## AI Perception Modules Entity
- **Name**: AI Perception Modules
- **Attributes**:
  - Module Type (enum: VSLAM, object detection, tracking)
  - Algorithm (string)
  - Input Type (sensor data format)
  - Output Type (perception data format)
  - Performance Metrics (accuracy, latency, resource usage)
- **Relationships**: Connected to robot sensors for input and navigation modules for output
- **Validation rules**: Must have valid performance metrics; input/output types must be compatible with connected components

## Voice Processing Components Entity
- **Name**: Voice Processing Components
- **Attributes**:
  - Component Type (enum: ASR, NLU, Action Planner)
  - Input Format (audio type/structure)
  - Output Format (command structure)
  - Model Type (specific model used)
  - Performance (accuracy, latency)
- **Relationships**: ASR connects to NLU, which connects to Action Planner
- **Validation rules**: Input/output formats must be compatible; performance within acceptable ranges for real-time processing