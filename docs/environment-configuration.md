# Environment Configuration

This document outlines the configuration required for the development and deployment environment for the Physical AI & Humanoid Robotics book examples.

## Development Environment Requirements

### Operating System
- Ubuntu 22.04 LTS recommended for ROS 2 development
- Windows 10/11 with WSL2 (Ubuntu 22.04) as alternative
- macOS with Docker for ROS 2 development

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

## ROS 2 Environment Setup

### Installation
```bash
# Install ROS 2 Humble Hawksbill
sudo apt update && sudo apt install curl gnupg lsb-release
curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros-keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(source /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

sudo apt update
sudo apt install ros-humble-desktop
sudo apt install python3-argcomplete python3-colcon-common-extensions

# Install ROS 2 development tools
sudo apt install ros-humble-gazebo-ros-pkgs
sudo apt install ros-humble-navigation2
sudo apt install ros-humble-nav2-bringup
```

### Environment Variables
Add to ~/.bashrc:
```bash
source /opt/ros/humble/setup.bash
source ~/physical_ai_ws/install/setup.bash
export GAZEBO_MODEL_PATH=$GAZEBO_MODEL_PATH:~/physical_ai_ws/src/my_robot/models
export GAZEBO_RESOURCE_PATH=$GAZEBO_RESOURCE_PATH:~/physical_ai_ws/src/my_robot/worlds
```

## Workspace Configuration

### Create Workspace
```bash
mkdir -p ~/physical_ai_ws/src
cd ~/physical_ai_ws
colcon build --symlink-install
```

## Simulation Environment

### Gazebo Setup
```bash
# Install Gazebo Garden
curl -sSL http://get.gazebosim.org | sh
sudo apt install gazebo-garden
```

### Isaac Sim Setup (Optional)
For advanced perception examples:
1. Install Isaac Sim from NVIDIA Developer website
2. Set up CUDA environment compatible with Isaac Sim version
3. Configure path variables for Isaac Sim assets

## Unity Environment (Optional)

### Installation
- Unity 2022.3 LTS
- Unity Robotics Package
- ROS# for Unity (for ROS communication)

## Python Environment

### Virtual Environment
```bash
python3 -m venv ~/physical_ai_env
source ~/physical_ai_env/bin/activate
pip install --upgrade pip
pip install rclpy
pip install ros-numpy
pip install openai  # For LLM integration examples
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118
pip install whisper  # For ASR examples
```

## Environment Variables File Template

Create `.env` file in your workspace:

```
# ROS 2 Configuration
ROS_DISTRO=humble
ROS_DOMAIN_ID=0

# API Keys (fill in with your values)
OPENAI_API_KEY=your_openai_api_key_here
NVIDIA_API_KEY=your_nvidia_api_key_here

# Hardware Configuration
REALSENSE_SERIAL=your_camera_serial

# Simulation Parameters
GAZEBO_WORLD=default
ISAAC_SIM_ASSETS_PATH=/path/to/isaac/sim/assets
```

## Docker Configuration (Alternative)

For containerized development, create a Dockerfile:

```dockerfile
FROM ros:humble-ros-base

# Install additional dependencies
RUN apt-get update && apt-get install -y \
    python3-pip \
    python3-colcon-common-extensions \
    gazebo \
    && rm -rf /var/lib/apt/lists/*

# Set up workspace
WORKDIR /workspace
COPY . .
RUN source /opt/ros/humble/setup.bash && colcon build

CMD ["bash"]
```

## Testing Environment Setup

After configuration, verify setup with:

```bash
# Test ROS 2
ros2 topic list

# Test Gazebo
gazebo --version

# Test Python packages
python3 -c "import rclpy; print('rclpy imported successfully')"
```

## Troubleshooting Common Issues

### ROS 2 Package Not Found
- Ensure ROS environment is sourced: `source /opt/ros/humble/setup.bash`
- Check ROS_DOMAIN_ID matches across terminals

### Gazebo Not Starting
- Check display/graphics driver compatibility
- Try running with `gazebo --verbose` for detailed error messages

### Python ImportError
- Verify virtual environment is active
- Check that packages were installed in the correct environment