import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/bookofai/__docusaurus/debug',
    component: ComponentCreator('/bookofai/__docusaurus/debug', '0b8'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/config',
    component: ComponentCreator('/bookofai/__docusaurus/debug/config', '67e'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/content',
    component: ComponentCreator('/bookofai/__docusaurus/debug/content', '787'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/globalData',
    component: ComponentCreator('/bookofai/__docusaurus/debug/globalData', '7ea'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/metadata',
    component: ComponentCreator('/bookofai/__docusaurus/debug/metadata', '356'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/registry',
    component: ComponentCreator('/bookofai/__docusaurus/debug/registry', '9b3'),
    exact: true
  },
  {
    path: '/bookofai/__docusaurus/debug/routes',
    component: ComponentCreator('/bookofai/__docusaurus/debug/routes', '483'),
    exact: true
  },
  {
    path: '/bookofai/',
    component: ComponentCreator('/bookofai/', '7a6'),
    routes: [
      {
        path: '/bookofai/',
        component: ComponentCreator('/bookofai/', 'd7c'),
        routes: [
          {
            path: '/bookofai/',
            component: ComponentCreator('/bookofai/', '635'),
            routes: [
              {
                path: '/bookofai/environment-configuration',
                component: ComponentCreator('/bookofai/environment-configuration', 'ee8'),
                exact: true
              },
              {
                path: '/bookofai/formatting-standards',
                component: ComponentCreator('/bookofai/formatting-standards', '6c8'),
                exact: true
              },
              {
                path: '/bookofai/module-1-ros/chapter-1-1-ros-2-core-concepts/',
                component: ComponentCreator('/bookofai/module-1-ros/chapter-1-1-ros-2-core-concepts/', '5e3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-1-ros/chapter-1-2-rclpy-python-bridge/',
                component: ComponentCreator('/bookofai/module-1-ros/chapter-1-2-rclpy-python-bridge/', 'a8c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-1-ros/chapter-1-3-robot-description-urdf/',
                component: ComponentCreator('/bookofai/module-1-ros/chapter-1-3-robot-description-urdf/', 'd0e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-1-ros/components',
                component: ComponentCreator('/bookofai/module-1-ros/components', '3b5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-2-digital-twin/chapter-2-1-gazebo-simulation/',
                component: ComponentCreator('/bookofai/module-2-digital-twin/chapter-2-1-gazebo-simulation/', 'e78'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-2-digital-twin/chapter-2-2-sensor-simulation/',
                component: ComponentCreator('/bookofai/module-2-digital-twin/chapter-2-2-sensor-simulation/', 'bb9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-2-digital-twin/chapter-2-3-unity-human-robot-interaction/',
                component: ComponentCreator('/bookofai/module-2-digital-twin/chapter-2-3-unity-human-robot-interaction/', '5b9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-2-digital-twin/consistency_verification',
                component: ComponentCreator('/bookofai/module-2-digital-twin/consistency_verification', '7e8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-2-digital-twin/environments',
                component: ComponentCreator('/bookofai/module-2-digital-twin/environments', '1a1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-3-ai-robot-brain/chapter-3-1-isaac-sim-photoreal-digital-twin/',
                component: ComponentCreator('/bookofai/module-3-ai-robot-brain/chapter-3-1-isaac-sim-photoreal-digital-twin/', '2a5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-3-ai-robot-brain/chapter-3-2-isaac-ros-accelerated-perception/',
                component: ComponentCreator('/bookofai/module-3-ai-robot-brain/chapter-3-2-isaac-ros-accelerated-perception/', 'ecf'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-3-ai-robot-brain/chapter-3-3-navigation-for-humanoids/',
                component: ComponentCreator('/bookofai/module-3-ai-robot-brain/chapter-3-3-navigation-for-humanoids/', '263'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-3-ai-robot-brain/perception-modules/',
                component: ComponentCreator('/bookofai/module-3-ai-robot-brain/perception-modules/', '8e6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-4-vla/chapter-4-1-voice-to-action/',
                component: ComponentCreator('/bookofai/module-4-vla/chapter-4-1-voice-to-action/', '444'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-4-vla/chapter-4-2-llm-cognitive-planning/',
                component: ComponentCreator('/bookofai/module-4-vla/chapter-4-2-llm-cognitive-planning/', '484'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-4-vla/chapter-4-3-capstone-autonomous-humanoid/',
                component: ComponentCreator('/bookofai/module-4-vla/chapter-4-3-capstone-autonomous-humanoid/', '77d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/module-4-vla/voice-components/',
                component: ComponentCreator('/bookofai/module-4-vla/voice-components/', '72e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/part-0-foundations/chapter-0-1-what-is-physical-ai/',
                component: ComponentCreator('/bookofai/part-0-foundations/chapter-0-1-what-is-physical-ai/', '7da'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/part-0-foundations/chapter-0-2-sensors-hardware-basics/',
                component: ComponentCreator('/bookofai/part-0-foundations/chapter-0-2-sensors-hardware-basics/', '399'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/part-0-foundations/chapter-0-3-sim-to-real-pipeline/',
                component: ComponentCreator('/bookofai/part-0-foundations/chapter-0-3-sim-to-real-pipeline/', 'b79'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/part-0-foundations/concepts',
                component: ComponentCreator('/bookofai/part-0-foundations/concepts', '66e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/bookofai/',
                component: ComponentCreator('/bookofai/', '378'),
                exact: true
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
