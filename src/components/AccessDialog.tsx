import type { Access, Stars } from "@/lib/path";
import { accessMessage } from "./access-message";
import { PixelDialog } from "./PixelDialog";

interface Props {
  access: Access;
  stars: Stars;
  onClose: () => void;
}

export function AccessDialog({ access, stars, onClose }: Props) {
  const { title, text } = accessMessage(access, stars);
  return (
    <PixelDialog title={title} onClose={onClose}>
      <p className="text-lg">{text}</p>
    </PixelDialog>
  );
}
