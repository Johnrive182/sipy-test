import React from 'react';
import IoniconBase from 'react-native-vector-icons/Ionicons';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

export function Icon({name, size = 20, color = '#000'}: IconProps) {
  return <IoniconBase name={name} size={size} color={color} />;
}
