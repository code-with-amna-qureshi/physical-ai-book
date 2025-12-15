# API Contracts: Physical AI & Humanoid Robotics Book

## Note on Contracts
Since this project is an educational book rather than a traditional software application, the "contracts" here refer to the interfaces and integration points between different systems described in the book modules.

## ROS 2 Interface Contracts

### Publisher-Subscriber Pattern
- **Topic**: `/sensor_data`
- **Message Type**: `sensor_msgs/PointCloud2` or `sensor_msgs/Image`
- **Expected Frequency**: 10-30 Hz depending on sensor
- **Content**: Raw sensor readings from cameras, LiDAR, or other perception sensors

### Service Interface
- **Service**: `/robot_move_to_pose`
- **Type**: `std_srvs/Trigger` or custom service
- **Request**: Target pose (x, y, theta) or (x, y, z, qx, qy, qz, qw)
- **Response**: Success/failure status and execution time

### Action Interface
- **Action**: `/navigate_to_goal`
- **Type**: `nav2_msgs/NavigateToPose`
- **Goal**: Target pose and navigation parameters
- **Feedback**: Progress percentage and current status
- **Result**: Success/failure with final status

## Simulation Interface Contracts

### Gazebo Model Interface
- **Model Topic**: `/model/{robot_name}/cmd_vel`
- **Message Type**: `geometry_msgs/Twist`
- **Parameters**: Linear and angular velocity commands
- **Update Rate**: Maximum 50 Hz for stable physics

### Sensor Simulation Interface
- **Camera Topic**: `/camera/rgb/image_raw`
- **Message Type**: `sensor_msgs/Image`
- **Resolution**: Configurable (typically 640x480 or 1280x720)
- **Frame Rate**: 10-30 Hz

## AI Integration Contracts

### Perception Pipeline Interface
- **Input Topic**: `/camera/rgb/image_raw`
- **Output Topic**: `/object_detection/detections`
- **Message Type**: `vision_msgs/Detection2DArray`
- **Expected Output**: Detected objects with bounding boxes and confidence scores

### LLM Planning Interface
- **Input**: Natural language command (string)
- **Output**: Sequence of ROS 2 actions
- **Format**: JSON structure representing the task plan
- **Safety Constraints**: Includes validation of generated actions

## Voice Processing Interface
- **Input**: Audio stream or text transcription
- **Output**: Structured command object
- **Message Type**: Custom `physical_ai_msgs/VoiceCommand`
- **Validation**: Includes intent classification and entity extraction