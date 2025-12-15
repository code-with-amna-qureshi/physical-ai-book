# Sim-to-Real Examples

This directory contains examples demonstrating sim-to-real concepts discussed in Part 0 of the book.

## Example 1: Basic Simulation Environment

A simple Gazebo world file to demonstrate basic simulation concepts.

### Files:
- `basic_world.world` - A simple world with basic shapes and lighting
- `robot_model.urdf` - A simple robot model for testing

## Example 2: Sensor Simulation

Examples showing how sensors behave differently in simulation vs real hardware.

### Files:
- `camera_simulation.py` - Demonstrates camera data in simulation
- `lidar_simulation.py` - Shows LiDAR point clouds in simulation
- `sensor_noise_model.py` - Example of adding realistic noise to sensor data

## Example 3: Control Transfer

Code demonstrating how to develop controller algorithms in simulation that can work on real hardware.

### Files:
- `sim_controller.py` - Controller for simulation
- `real_controller.py` - Adapted controller for real hardware
- `difference_analysis.py` - Tool to analyze differences between sim and real performance