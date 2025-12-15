# Quickstart Guide: Physical AI & Humanoid Robotics Book

## Prerequisites

Before starting with the book content, you'll need to set up your development environment:

### Hardware Requirements
- **Development Workstation**: 
  - CPU: Multi-core processor (Intel i7 or equivalent)
  - RAM: 32GB or more recommended
  - GPU: NVIDIA RTX 3080 or better (for Isaac Sim and AI processing)
  - Storage: 2TB SSD for simulations and datasets

- **Robotics Hardware (Optional for Simulation)**:
  - NVIDIA Jetson Orin NX Developer Kit
  - Intel RealSense depth camera (D400 series)
  - Compatible humanoid robot platform (Unitree Go2, OP3, or equivalent)

### Software Requirements
- Ubuntu 22.04 LTS (Native installation recommended)
- ROS 2 Humble Hawksbill
- Gazebo Garden (or newer version)
- NVIDIA Isaac Sim (optional, for advanced perception)
- Unity 2022.3 LTS (with Robotics Package)
- Docker (for containerized examples)
- Git and Git LFS

## Environment Setup

### 1. Install Ubuntu 22.04 LTS
- Download Ubuntu 22.04 LTS ISO from official site
- Create bootable USB drive using Rufus (Windows) or dd command (Linux/Mac)
- Install on your development machine (dual-boot if needed)

### 2. Install ROS 2 Humble Hawksbill
```bash
# Set locale
locale  # check for UTF-8
sudo locale-gen en_US.UTF-8

# Setup sources
sudo apt update && sudo apt install curl gnupg lsb-release
curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros-keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# Install ROS 2
sudo apt update
sudo apt install ros-humble-desktop
sudo apt install python3-argcomplete python3-colcon-common-extensions

# Source ROS 2
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

### 3. Install Gazebo
```bash
# Add Gazebo repository
sudo apt install curl gnupg lsb-release
curl -sSL http://get.gazebosim.org | sh

# Install Gazebo Garden
sudo apt install gazebo-garden
```

### 4. Set up Workspace
```bash
# Create workspace directory
mkdir -p ~/physical_ai_ws/src
cd ~/physical_ai_ws

# Build workspace
colcon build --symlink-install
echo "source ~/physical_ai_ws/install/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

## Running Your First Example

### 1. Clone the Book Repository
```bash
cd ~/physical_ai_ws/src
git clone https://github.com/[your-repo]/physical-ai-book.git
cd ~/physical_ai_ws
colcon build --packages-select physical_ai_examples
source install/setup.bash
```

### 2. Launch a Basic ROS 2 Node
```bash
# Terminal 1: Launch the example publisher
ros2 run physical_ai_examples publisher

# Terminal 2: Launch the example subscriber
ros2 run physical_ai_examples subscriber
```

### 3. Run a Gazebo Simulation
```bash
# Launch the empty world simulation
ros2 launch physical_ai_examples empty_world.launch.py

# In another terminal, check available topics
ros2 topic list
```

## Next Steps

1. Proceed to **Chapter 1.1: ROS 2 Core Concepts** to understand the fundamentals
2. Complete the hands-on exercises in each module before moving to the next
3. Follow the book's module sequence: Foundations → ROS 2 → Digital Twin → AI-Robot Brain → VLA
4. Complete the capstone project integrating all components

## Troubleshooting

### Common Issues
- **CUDA/GPU Problems**: Ensure NVIDIA drivers are properly installed and match your ROS/Isaac versions
- **Permission Issues**: Some ROS commands may require specific environment setup; always source your workspace
- **Simulation Performance**: If Gazebo runs slowly, reduce physics update rate or simplify scene complexity

### Getting Help
- Check the official ROS 2 documentation: https://docs.ros.org/
- Gazebo tutorials: http://gazebosim.org/tutorials
- Join the ROS community forums for additional support