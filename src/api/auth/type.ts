export interface IMenuItem {
  id: number;
  pid: number;
  title: string;
  icon: string;
  href: string;
  key: string;
  hidden: number;
  weight: number;
  type: number;
  component: string;
}
