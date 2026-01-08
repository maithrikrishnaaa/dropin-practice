import { FunctionComponent, h } from 'preact';
import './HelloWorld.css';

export interface HelloWorldProps {
  message?: string;
}

export const HelloWorld: FunctionComponent<HelloWorldProps> = ({ message = 'Hello from Drop-in!' }) => {
  return <div className="hello-world">{message}</div>;
};

export default HelloWorld;
