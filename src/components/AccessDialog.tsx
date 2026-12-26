import type { Access, Completed } from "@/lib/path";
import { accessMessage } from "./access-message";
import { PixelDialog } from "./PixelDialog";

interface Props {
  access: Access;
  completed: Completed;
  onClose: () => void;
}

export function AccessDialog({ access, completed, onClose }: Props) {
  const { title, text } = accessMessage(access, completed);
  return (
    <PixelDialog title={title} onClose={onClose}>
      <p className="text-lg">{text}</p>
    </PixelDialog>
  );
}
