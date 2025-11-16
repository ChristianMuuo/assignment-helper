
import { Assignment } from './types';

export const ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    title: "Expert Systems and AI in Business Applications",
    tasks: [
      {
        id: "1-1",
        title: "Expert System Prototype",
        description: "Design a simple rule-based expert system to simulate human reasoning in a specific business or technical domain. It should include a knowledge base, inference engine, user interface, and an explanation facility."
      },
      {
        id: "1-2",
        title: "Decision Support System Simulation",
        description: "Demonstrate how a Decision Support System (DSS) aids business decision-making by simulating a case like sales forecasting or inventory management. Include input data, a model/rule, and a recommendation."
      },
      {
        id: "1-3",
        title: "AI in Business Case Analysis",
        description: "Examine how a real-world company (e.g., Amazon, PayPal) applies AI and expert systems. Analyze the system's purpose, components, benefits, and challenges."
      }
    ]
  },
  {
    id: 2,
    title: "Learning and Adaptive Systems",
    tasks: [
      {
        id: "2-1",
        title: "Implementing a Supervised Learning Model",
        description: "Train and evaluate a Decision Tree Classifier or other supervised model using a real dataset (e.g., Iris, Titanic). Perform data splitting, model training, and evaluation using metrics like accuracy and a confusion matrix."
      },
      {
        id: "2-2",
        title: "Unsupervised Learning and Pattern Recognition",
        description: "Explore clustering (K-Means) and feature reduction (PCA) to identify hidden patterns in data. Visualize the clusters and interpret their meaning."
      },
      {
        id: "2-3",
        title: "Building a Simple Learning Agent",
        description: "Simulate a simple reinforcement learning scenario (e.g., a robot in a grid) to show how an agent learns from actions and rewards using simple Q-learning logic."
      },
      {
        id: "2-4",
        title: "Reflective Case Analysis",
        description: "Analyze a real-life ML/AI system like AlphaGo, Netflix Recommendations, or Tesla Autopilot. Describe its learning approach, model type, advantages, and limitations."
      }
    ]
  }
];
