import { useEffect, useRef, useState, type ReactNode, type ImgHTMLAttributes } from 'react';
import { Check, Copy, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, type ButtonProps, IconButton } from './Button';
import { Dialog } from './Dialog';
import { cn } from '../utils/cn';

export const useClipboard = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
      return true;
    } catch {
      setCopied(false);
      return false;
    }
  };
  return { copied, copy };
};

export const CopyButton = ({
  text,
  onResult,
  children = '复制',
  ...props
}: ButtonProps & { text: string; onResult?: (ok: boolean) => void }) => {
  const { copied, copy } = useClipboard();
  const [failed, setFailed] = useState(false);
  return (
    <Button
      {...props}
      leftIcon={copied ? <Check size={14} /> : <Copy size={14} />}
      onClick={async () => {
        const ok = await copy(text);
        setFailed(!ok);
        onResult?.(ok);
      }}
    >
      {copied ? '已复制' : failed ? '复制失败，请重试' : children}
    </Button>
  );
};

export interface FilePickerProps {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  drop?: boolean;
  children: ReactNode;
  onFiles: (files: File[]) => void;
  onReject?: (files: File[]) => void;
}
export const FilePicker = ({
  accept,
  multiple,
  disabled,
  children,
  onFiles,
  onReject,
  drop,
}: FilePickerProps) => {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [invalid, setInvalid] = useState(false);
  function pick(list: FileList | null) {
    if (!list?.length || disabled) return;
    const files = Array.from(list);
    const rules = accept
      ?.toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const rejects = rules?.length
      ? files.filter(
          (f) =>
            !rules.some((rule) =>
              rule.startsWith('.')
                ? f.name.toLowerCase().endsWith(rule)
                : rule.endsWith('/*')
                  ? f.type.startsWith(rule.slice(0, -1))
                  : f.type === rule,
            ),
        )
      : [];
    const invalidCount = !multiple && files.length > 1;
    setInvalid(!!rejects.length || invalidCount);
    if (rejects.length || invalidCount) {
      onReject?.(invalidCount ? files : rejects);
      return;
    }
    onFiles(files);
  }
  return (
    <span
      className={cn('air-file', drop && 'air-file--drop', over && 'air-file--over')}
      onDragOver={(e) => {
        if (drop) {
          e.preventDefault();
          setOver(!disabled);
        }
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        if (drop) {
          e.preventDefault();
          setOver(false);
          pick(e.dataTransfer.files);
        }
      }}
    >
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        disabled={disabled}
        multiple={multiple}
        onChange={(e) => {
          const files = e.target.files;
          pick(files);
          e.target.value = '';
        }}
      />
      <Button size="sm" disabled={disabled} onClick={() => input.current?.click()}>
        {children}
      </Button>
      {invalid && !onReject && <small role="alert">请检查文件类型和数量</small>}
    </span>
  );
};

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: ReactNode;
  placeholder?: ReactNode;
}
export const Image = ({
  fallback = '图片加载失败',
  placeholder,
  src,
  onLoad,
  onError,
  ...props
}: ImageProps) => {
  const [result, setResult] = useState<{ src?: string; failed: boolean }>();
  if (result && result.src === src && result.failed) return <span role="status">{fallback}</span>;
  return (
    <>
      {(!result || result.src !== src) && placeholder}
      <img
        {...props}
        src={src}
        onLoad={(e) => {
          setResult({ src, failed: false });
          onLoad?.(e);
        }}
        onError={(e) => {
          setResult({ src, failed: true });
          onError?.(e);
        }}
      />
    </>
  );
};

export interface ImagePreviewProps {
  images: readonly string[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
  alt?: string;
}
export const ImagePreview = ({
  images,
  index,
  onChange,
  onClose,
  alt = '图片预览',
}: ImagePreviewProps) => {
  const move = (step: number) => onChange((index + step + images.length) % images.length);
  if (!images[index]) return null;
  return (
    <Dialog
      open
      onClose={onClose}
      title={alt}
      width="min(92vw, 1100px)"
      className="air-preview"
      initialFocus=".air-preview-content"
    >
      <div
        tabIndex={0}
        className="air-preview-content"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
      >
        {images.length > 1 && (
          <IconButton label="上一张" onClick={() => move(-1)}>
            <ChevronLeft />
          </IconButton>
        )}
        <Image key={images[index]} src={images[index]} alt={alt + ' ' + (index + 1)} />
        {images.length > 1 && (
          <IconButton label="下一张" onClick={() => move(1)}>
            <ChevronRight />
          </IconButton>
        )}
      </div>
    </Dialog>
  );
};
