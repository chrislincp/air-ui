import { Icon } from './Icon';
import { motionTime } from '../utils/motion';
import {
  type CSSProperties,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type ImgHTMLAttributes,
} from 'react';
import { Button, type NativeButtonProps, IconButton } from './Button';
import { Dialog } from './Dialog';
import { cn } from '../utils/cn';
import { Spinner } from './Spinner';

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
  onClick,
  leftIcon = <Icon name="Copy" size={14} />,
  ...props
}: NativeButtonProps & { text: string; onResult?: (ok: boolean) => void }) => {
  const { copied, copy } = useClipboard();
  const [failed, setFailed] = useState(false);
  return (
    <Button
      {...props}
      leftIcon={copied ? <Icon name="Check" size={14} /> : leftIcon}
      onClick={async (event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const ok = await copy(text);
        setFailed(!ok);
        onResult?.(ok);
      }}
    >
      {copied ? '已复制' : failed ? '复制失败，请重试' : children}
    </Button>
  );
};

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
export const FilePicker = ({
  accept,
  maxFiles,
  maxSize,
  multiple,
  disabled,
  children,
  onFiles,
  onReject,
  drop,
}: FilePickerProps) => {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');
  const messages = {
    type: '文件类型不符合要求',
    size: '文件超过大小限制',
    count: '文件数量超过限制',
  };
  function pick(list: FileList | null) {
    if (!list?.length || disabled) return;
    const files = Array.from(list);
    const rules = accept
      ?.toLowerCase()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const limit = multiple ? maxFiles : 1;
    const reasons: FileRejection[] = [];
    for (const file of files) {
      if (limit !== undefined && files.length > limit) {
        reasons.push({ file, reason: 'count' });
      } else if (maxSize !== undefined && file.size > maxSize) {
        reasons.push({ file, reason: 'size' });
      } else if (
        rules?.length &&
        !rules.some((rule) =>
          rule.startsWith('.')
            ? file.name.toLowerCase().endsWith(rule)
            : rule.endsWith('/*')
              ? file.type.toLowerCase().startsWith(rule.slice(0, -1))
              : file.type.toLowerCase() === rule,
        )
      ) {
        reasons.push({ file, reason: 'type' });
      }
    }
    if (reasons.length) {
      setError(messages[reasons[0].reason]);
      onReject?.(
        reasons.map(({ file }) => file),
        reasons,
      );
      return;
    }
    setError('');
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
      {error && !onReject && <small role="alert">{error}</small>}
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
  className,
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
        className={cn(result && result.src === src && 'air-image-ready', className)}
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

function PreviewFrame({ src, alt, direction }: { src: string; alt: string; direction: number }) {
  const [frame, setFrame] = useState<{ current?: string; previous?: string }>({});
  const pending = frame.current !== src;
  const previous = pending ? frame.current : frame.previous;
  return (
    <div
      className="air-preview-frame"
      style={{ '--air-shift': direction * 16 + 'px' } as CSSProperties}
    >
      {previous && (
        <img
          key={'previous-' + previous}
          src={previous}
          alt=""
          aria-hidden="true"
          className={pending ? undefined : 'air-image-old'}
          onAnimationEnd={() =>
            setFrame((current) =>
              current.previous === previous ? { current: current.current } : current,
            )
          }
        />
      )}
      <Image
        key={src}
        src={src}
        alt={alt}
        placeholder={
          <span className="air-preview-loading">
            <Spinner label="图片加载中" size={20} />
          </span>
        }
        onLoad={(event) => {
          const animate = motionTime(event.currentTarget) > 0;
          setFrame((old) => ({
            current: src,
            previous: animate && old.current !== src ? old.current : undefined,
          }));
        }}
        onError={() => setFrame({})}
      />
    </div>
  );
}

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
  const [direction, setDirection] = useState(1);
  function move(step: number) {
    setDirection(step);
    onChange((index + step + images.length) % images.length);
  }
  return (
    <Dialog
      open={!!images[index]}
      keepMounted={false}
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
            <Icon name="ChevronLeft" />
          </IconButton>
        )}
        <PreviewFrame src={images[index]} direction={direction} alt={alt + ' ' + (index + 1)} />
        {images.length > 1 && (
          <IconButton label="下一张" onClick={() => move(1)}>
            <Icon name="ChevronRight" />
          </IconButton>
        )}
      </div>
    </Dialog>
  );
};
