# Simulation Environments Entity Documentation

This document describes the simulation environments following the data model specification.

## Entity: Gazebo Environment

**Environment Type**: Gazebo
**Physics Parameters**: 
- Gravity: 0, 0, -9.8 (standard Earth gravity)
- Real-time factor: 1.0 (or configurable)
- Solver: ODE, Bullet, or DART
- Collision detection engine: configurable

**Scene Description**: SDF (Simulation Description Format) file defining the 3D world
**Sensor Configurations**: 
- Camera: Resolution, FOV, noise parameters
- LiDAR: Range, resolution, noise models
- IMU: Sample rate, noise, bias characteristics
- Force/Torque: Range, resolution, update rate
**Object Models**: 3D models in Gazebo Model Database format

### Characteristics:
- High-fidelity physics simulation using ODE, Bullet, or DART
- Realistic rendering with support for various lighting conditions
- Extensive sensor simulation capabilities
- Plugin architecture for custom functionality
- Integration with ROS/ROS 2 through gazebo_ros packages

## Entity: Isaac Sim Environment

**Environment Type**: Isaac Sim
**Physics Parameters**: 
- Gravity: Configurable (typically 0, 0, -9.8)
- Real-time factor: 1.0 (or configurable)
- Solver: PhysX
- Timestep: Configurable

**Scene Description**: USD (Universal Scene Description) files with NVIDIA extensions
**Sensor Configurations**: 
- RGB Camera: Resolution, exposure, noise
- Depth Camera: Accuracy, range, noise
- LiDAR: Range, resolution, multiple returns
- IMU: Configurable noise and bias models
**Object Models**: USD, FBX, or OBJ models with PhysX properties

### Characteristics:
- GPU-accelerated physics and rendering
- Photorealistic rendering using Omniverse
- Synthetic data generation capabilities
- Integration with Isaac ROS for perception
- Support for domain randomization

## Entity: Unity Environment

**Environment Type**: Unity
**Physics Parameters**: 
- Gravity: Configurable (typically (0, -9.81, 0))
- Fixed timestep: Configurable
- Solver: PhysX
- Collision detection: Continuous or discrete

**Scene Description**: Unity scene files (.unity) with GameObject hierarchy
**Sensor Configurations**: 
- Camera: FOV, resolution, post-processing effects
- LiDAR: Simulated using raycasting
- IMU: Derived from physics simulation
- Force/Torque: Physics-based force sensing
**Object Models**: FBX, OBJ, or native Unity formats

### Characteristics:
- High-quality real-time rendering
- VR/AR support for immersive experiences
- Extensive asset store and third-party integration
- C# scripting for custom behavior implementation
- Robotics Package for ROS integration

## Entity: Webots Environment

**Environment Type**: Webots
**Physics Parameters**: 
- Gravity: Configurable (default 0, 0, -9.81)
- Real-time factor: 1.0 (or configurable)
- Solver: ODE
- Timestep: Configurable

**Scene Description**: PROTO files and World files defining the environment
**Sensor Configurations**: 
- Camera: Resolution, field of view, noise
- LiDAR: Range, resolution, noise
- IMU: Update rate, noise characteristics
- GPS: Accuracy, update rate
**Object Models**: PROTO definitions and VRML97 geometry

### Characteristics:
- Built-in robot models and environments
- Multiple programming language support
- Integrated development environment
- Open-source with plugin architecture
- Support for multiple physics engines

## Entity: AirSim Environment

**Environment Type**: AirSim
**Physics Parameters**: 
- Gravity: Configurable (typically standard gravity)
- Real-time factor: 1.0 (or configurable)
- Solver: Unreal Engine physics
- Substep settings: Configurable

**Scene Description**: Unreal Engine environments with additional AirSim settings
**Sensor Configurations**: 
- Camera: Multiple types (RGB, depth, surface normals, segmentation)
- LiDAR: 2D and 3D configurations
- IMU: Configurable noise and bias
- Barometer: Altitude and pressure sensing
**Object Models**: Unreal Engine assets

### Characteristics:
- Based on Unreal Engine 4 for high-fidelity graphics
- Specialized for aerial vehicles but extensible to ground robots
- Rich sensor simulation capabilities
- Python and C++ APIs for control
- Machine learning integration

## Entity: Mujoco Environment

**Environment Type**: Mujoco
**Physics Parameters**: 
- Gravity: Configurable (typically 0, 0, -9.81)
- Real-time factor: Configurable
- Solver: Position-based or velocity-based
- Timestep: Configurable with adaptive stepping

**Scene Description**: XML files with MJCF (Mujoco XML) format
**Sensor Configurations**: 
- Force/Torque: High-fidelity force sensing
- IMU: Accelerometer and gyroscope
- Joint sensors: Position, velocity, actuator forces
- Custom sensors: Configurable based on model
**Object Models**: XML-based model definitions with geometric primitives

### Characteristics:
- High-fidelity physics simulation
- Excellent for manipulation and contact-rich tasks
- Fast and accurate simulation
- Academic and commercial licensing options
- Integration with reinforcement learning frameworks

## Entity: PyBullet Environment

**Environment Type**: PyBullet
**Physics Parameters**: 
- Gravity: Configurable (default 0, 0, -9.8)
- Real-time factor: Configurable
- Solver: LCP (Linear Complementarity Problem)
- Timestep: Configurable

**Scene Description**: URDF, SDF, or directly through Python APIs
**Sensor Configurations**: 
- Camera: RGB, depth, segmentation
- Joint sensors: Position, velocity, force
- Force/Torque: Joint and contact force sensors
- IMU: Derived from physics state
**Object Models**: URDF, SDF, OBJ, or directly created in Python

### Characteristics:
- Python-based interface
- Fast physics simulation
- Good for reinforcement learning applications
- Support for collision detection and inverse kinematics
- Cross-platform compatibility

## Relationships

### With Robot Models:
- Contains robot models that instantiate and simulate their behavior
- Defines coordinate frames and transforms for robot navigation
- Provides environmental context for robot operation

### With AI Perception Modules:
- Supplies sensor data for perception algorithms
- Provides ground truth data for training and validation
- Simulates environmental conditions affecting perception

## Validation Rules

- Environment files must have valid syntax per format (SDF, USD, Unity scene, etc.)
- Physics parameters must be within realistic ranges
- Sensor configurations must be compatible with the physics engine
- Object models must be properly referenced and accessible
- Coordinate systems must be consistent within the environment

## Summary

These simulation environments provide different capabilities and trade-offs for robotics development, from high-fidelity physics simulation to photorealistic rendering. The choice of environment depends on the specific requirements of the robotic application, including accuracy needs, performance requirements, and integration with other tools in the development pipeline.