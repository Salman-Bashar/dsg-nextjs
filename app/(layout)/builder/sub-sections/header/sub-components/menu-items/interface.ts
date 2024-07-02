import { IHeader } from '../../interface';

export interface IMenuItems extends IHeader {
  clickHandler?: () => void;
}
