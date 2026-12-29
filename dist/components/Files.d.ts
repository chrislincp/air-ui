import { type ReactNode, type ImgHTMLAttributes } from 'react';
import { type NativeButtonProps } from './Button';
export declare const useClipboard: () => {
    copied: boolean;
    copy: (text: string) => Promise<boolean>;
};
export declare const CopyButton: ({ text, onResult, children, onClick, leftIcon, ...props }: NativeButtonProps & {
    text: string;
    onResult?: (ok: boolean) => void;
}) => import("react").JSX.Element;
export interface FileRejection {
    file: File;
    reason: 'type' | 'size' | 'count';
}
export interface FilePickerProps {
    maxSize?: number;
    maxFiles?: number;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    drop?: boolean;
    children: ReactNode;
    onFiles: (files: File[]) => void;
    onReject?: (files: File[], reasons: FileRejection[]) => void;
}
export declare const FilePicker: ({ accept, maxFiles, maxSize, multiple, disabled, children, onFiles, onReject, drop, }: FilePickerProps) => import("react").JSX.Element;
export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    fallback?: ReactNode;
    placeholder?: ReactNode;
}
export declare const Image: ({ fallback, placeholder, className, src, onLoad, onError, ...props }: ImageProps) => import("react").JSX.Element;
export interface ImagePreviewProps {
    images: readonly string[];
    index: number;
    onChange: (index: number) => void;
    onClose: () => void;
    alt?: string;
}
export declare const ImagePreview: ({ images, index, onChange, onClose, alt, }: ImagePreviewProps) => import("react").JSX.Element;
