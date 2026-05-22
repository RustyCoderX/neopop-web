import styled from 'styled-components';
import { DropdownConfig } from './types';

export const DropdownContainer = styled.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    --webkit-user-select: none;
    padding: 10px 15px;
    border: ${({ border }: DropdownConfig) => `1px solid ${border}`};
    background: transparent;
    margin: 0;
    padding: 10px 15px;
    outline: none;
    cursor: pointer;
    &.no-label {
        width: 22px;
        min-width: 22px;
        height: 22px;
        padding: 0px;
    }
`;
