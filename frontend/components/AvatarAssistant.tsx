// frontend/components/AvatarAssistant.tsx
import React from 'react';

const AvatarAssistant: React.FC = () => (
  <div className="flex justify-center">
    <iframe
      src="https://demo.readyplayer.me/avatar?frameApi"
      width="400"
      height="400"
      allow="camera *; microphone *; gyroscope *; accelerometer *"
      title="3D Avatar Assistant"
      className="border-2 border-blue-500 rounded-lg"
    ></iframe>
  </div>
);

export default AvatarAssistant;
