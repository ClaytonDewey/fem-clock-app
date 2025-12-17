import { ArrowDown, ArrowUp, Moon, Refresh, Sun } from '.';

const Icon = ({
  name,
}: {
  name: 'arrow-down' | 'arrow-up' | 'moon' | 'refresh' | 'sun';
}) => {
  switch (name) {
    case 'arrow-down':
      return <ArrowDown />;
    case 'arrow-up':
      return <ArrowUp />;
    case 'moon':
      return <Moon />;
    case 'refresh':
      return <Refresh />;
    case 'sun':
      return <Sun />;
    default:
      return null;
  }
};

export default Icon;
