import { IHeader } from '../../interface';

export interface IMenuItems extends IHeader {
  sticky: boolean;
  clickHandler?: () => void;
}
