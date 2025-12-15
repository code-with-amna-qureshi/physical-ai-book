# Basic Gazebo World Example

This example demonstrates a simple Gazebo simulation environment with a basic robot and objects.

## Files:
- `basic_world.world` - A simple world containing a ground plane, a light source, a basic robot, and some objects
- `README.md` - This file

## Running the Example:

1. Source your ROS 2 environment:
   ```bash
   source /opt/ros/humble/setup.bash
   ```

2. Launch the world:
   ```bash
   gazebo basic_world.world
   ```

This will open Gazebo with a simple robot in an environment with basic objects.

## Key Components:

- **Simple Robot**: A basic differential drive robot model
- **Ground Plane**: Provides a surface for the robot to move on
- **Light Source**: Sun model for illumination
- **Obstacles**: Box and cylinder objects for the robot to navigate around

## Educational Value:

This example demonstrates fundamental concepts in Gazebo simulation:
- World file structure in SDF format
- Robot model definition with collision and visual properties
- Environmental objects
- Physical properties (mass, inertia)