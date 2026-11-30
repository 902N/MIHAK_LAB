import { useEffect, useState } from 'react';
import { resolveImages } from '../../services/cms';
import type { StoredImage } from '../../types/cms';

export function ImageField({ label, image, disabled, onUpload, onChange }: {
  label: string; image?: StoredImage; disabled: boolean;
  onUpload: (file: File) => void; onChange: (value?: StoredImage) => void;
}) {
  return <fieldset className="admin-panel">
    <legend>{label}</legend>
    {image ? <>
      <ImagePreview image={image} />
      <label>이미지 대체 텍스트<input value={image.alt} disabled={disabled}
        onChange={(event) => onChange({ ...image, alt: event.target.value })} /></label>
      <button type="button" disabled={disabled} onClick={() => onChange()}>이미지 연결 해제</button>
    </> : <Upload label={label + ' 업로드'} disabled={disabled} onUpload={onUpload} />}
  </fieldset>;
}

export function Upload({ label, disabled, onUpload }: { label: string; disabled: boolean; onUpload: (file: File) => void }) {
  return <label>{label}<input type="file" disabled={disabled} accept="image/jpeg,image/png,image/webp,image/avif"
    onChange={(event) => {
      const file = event.currentTarget.files?.[0];
      if (file) onUpload(file);
      event.currentTarget.value = '';
    }} /></label>;
}

export function ImagePreview({ image }: { image: StoredImage }) {
  const [preview, setPreview] = useState<{ path: string; url?: string }>();
  useEffect(() => {
    let active = true;
    void resolveImages([image]).then((urls) => {
      if (active) setPreview({ path: image.path, url: urls[image.path] });
    }).catch(() => { if (active) setPreview({ path: image.path }); });
    return () => { active = false; };
  }, [image]);
  if (preview?.path !== image.path) return <p role="status">이미지를 불러오는 중…</p>;
  return preview.url ? <img className="admin-image" src={preview.url} alt={image.alt} /> : <p>이미지를 불러올 수 없습니다.</p>;
}
