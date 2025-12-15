# Robot Description (URDF)

URDF (Unified Robot Description Format) is an XML-based format used in ROS to describe robot models. It defines the physical and visual properties of a robot, including links, joints, and their relationships.

## What is URDF?

URDF is the standard format for representing robot models in ROS. It describes:

- **Physical structure**: Links (rigid bodies) and their properties
- **Kinematic structure**: Joints connecting the links
- **Visual properties**: How the robot looks in simulation and visualization
- **Collision properties**: How the robot interacts with its environment

## URDF Structure

A URDF file typically contains:

- `<robot>`: Root element naming the robot
- `<link>`: Rigid body elements describing physical parts
- `<joint>`: Connectors between links with kinematic properties
- `<material>`: Visual appearance properties
- `<gazebo>`: Simulation-specific extensions

## Links

Links represent rigid bodies in the robot:

```xml
<link name="link_name">
  <inertial>
    <origin xyz="0 0 0.5" rpy="0 0 0"/>
    <mass value="1"/>
    <inertia ixx="1" ixy="0" ixz="0" iyy="1" iyz="0" izz="1"/>
  </inertial>
  <visual>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <cylinder length="1" radius="0.1"/>
    </geometry>
  </visual>
  <collision>
    <origin xyz="0 0 0" rpy="0 0 0"/>
    <geometry>
      <cylinder length="1" radius="0.1"/>
    </geometry>
  </collision>
</link>
```

### Link Properties:
- **Inertial**: Mass, center of mass, and inertia tensor
- **Visual**: How the link appears in visualization
- **Collision**: How the link interacts in physics simulation

## Joints

Joints define connections between links:

```xml
<joint name="joint_name" type="revolute">
  <parent link="parent_link_name"/>
  <child link="child_link_name"/>
  <origin xyz="0 0 1" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>
  <limit lower="-1.57" upper="1.57" effort="10" velocity="1"/>
</joint>
```

### Joint Types:
- **Revolute**: Rotational joint with limited range
- **Continuous**: Rotational joint without limits
- **Prismatic**: Linear sliding joint
- **Fixed**: No movement (rigid connection)
- **Floating**: 6DOF movement
- **Planar**: Movement on a plane

## Complete Robot Example

```xml
<?xml version="1.0"?>
<robot name="simple_robot">
  <!-- Base link -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Arm link -->
  <link name="arm_link">
    <visual>
      <geometry>
        <box size="0.05 0.05 0.5"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.05 0.05 0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <!-- Joint connecting base and arm -->
  <joint name="base_to_arm" type="revolute">
    <parent link="base_link"/>
    <child link="arm_link"/>
    <origin xyz="0 0 0.25" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="-1.57" upper="1.57" effort="10" velocity="1"/>
  </joint>
</robot>
```

## Xacro for Complex Models

Xacro (XML Macros) extends URDF with macros, mathematical expressions, and includes:

```xml
<?xml version="1.0"?>
<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="robot_with_xacro">
  
  <!-- Define a property -->
  <xacro:property name="wheel_radius" value="0.1"/>
  
  <!-- Define a macro for repeated elements -->
  <xacro:macro name="wheel" params="prefix parent xyz">
    <link name="${prefix}_wheel">
      <visual>
        <geometry>
          <cylinder radius="${wheel_radius}" length="0.05"/>
        </geometry>
      </visual>
    </link>
    
    <joint name="${prefix}_wheel_joint" type="continuous">
      <parent link="${parent}"/>
      <child link="${prefix}_wheel"/>
      <origin xyz="${xyz}" rpy="0 0 0"/>
      <axis xyz="0 1 0"/>
    </joint>
  </xacro:macro>
  
  <!-- Use the macro -->
  <xacro:wheel prefix="front" parent="base_link" xyz="0.5 0 0"/>
  <xacro:wheel prefix="back" parent="base_link" xyz="-0.5 0 0"/>
</robot>
```

## Robot Model Validation

Validate your URDF models with:
- `check_urdf <urdf_file>`: Checks for structural errors
- `urdf_to_graphiz <urdf_file>`: Creates a visual graph of the kinematic structure

## Controllers and Joint Limits

URDF defines the physical structure but controllers manage the behavior:

```xml
<gazebo>
  <plugin name="gazebo_ros_control" filename="libgazebo_ros_control.so">
    <robotNamespace>/robot_name</robotNamespace>
  </plugin>
</gazebo>
```

## Best Practices

### 1. Proper Inertial Properties
Accurate inertial properties are crucial for simulation stability:
- Use CAD software to calculate inertia tensors
- Verify that the center of mass is correctly positioned
- Ensure mass values are realistic

### 2. Collision vs Visual Models
- Use simpler geometries for collision models to improve performance
- Detailed visual models can be used for visualization
- Consider using different meshes for collision and visual elements

### 3. Frame Conventions
- Use consistent coordinate systems (typically right-handed)
- Align joint axes with the physical capabilities of the joint
- Follow REP-105 for standard frames

### 4. Scaling
- Be consistent with units (typically meters for length)
- Verify all dimensions are in the same coordinate system
- Use consistent scale across all parts of the model

## Integration with ROS 2

URDF integrates with ROS 2 through:

- **robot_state_publisher**: Publishes transforms for the robot's links
- **joint_state_publisher**: Publishes joint states for visualization
- **Controllers**: Manage actual hardware or simulated joint movements

## Summary

URDF is a powerful tool for describing robot models in ROS 2. Understanding its structure and proper usage is essential for robotics simulation and visualization. Xacro extends URDF's capabilities by providing macros and expressions for complex robot models.