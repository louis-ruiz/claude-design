import { useEffect, useState } from "react";
import { Popover } from "radix-ui";

import { trackEvent } from "../analytics";
import { t } from "../i18n";
import { STICKERS, stickerToFile } from "../stickers/stickers";

import { useExcalidrawContainer } from "./App";
import { IconButton } from "./IconButton";
import { stickerToolIcon } from "./icons";

import "./StickerPicker.scss";

import type { Sticker } from "../stickers/stickers";
import type { AppClassProperties } from "../types";

const SIDE_OFFSET = 16;
/** random offset (px) so consecutive stickers don't stack perfectly */
const JITTER = 24;

export const StickerPicker = ({ app }: { app: AppClassProperties }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { container } = useExcalidrawContainer();

  // close when the user starts interacting with the canvas
  useEffect(() => {
    return app.onPointerDownEmitter.on(() => setIsOpen(false));
  }, [app]);

  const insertSticker = (sticker: Sticker) => {
    const { scrollX, scrollY, width, height, zoom } = app.state;
    const jitter = () => (Math.random() - 0.5) * JITTER;
    trackEvent("toolbar", "sticker", "ui");
    app.insertImages(
      [stickerToFile(sticker)],
      width / 2 / zoom.value - scrollX + jitter(),
      height / 2 / zoom.value - scrollY + jitter(),
      { stickerId: sticker.id },
    );
    setIsOpen(false);
  };

  return (
    <Popover.Root open={isOpen}>
      <Popover.Trigger asChild>
        <IconButton
          type="toggle"
          icon={stickerToolIcon}
          checked={isOpen}
          title={t("toolBar.stickers")}
          aria-label={t("toolBar.stickers")}
          data-testid="toolbar-stickers"
          onSelect={() => setIsOpen((v) => !v)}
        />
      </Popover.Trigger>
      <Popover.Content
        className="sticker-picker-content"
        sideOffset={SIDE_OFFSET}
        collisionBoundary={container ?? undefined}
      >
        {STICKERS.map((sticker) => (
          <button
            key={sticker.id}
            type="button"
            className="sticker-picker__item"
            title={t(`stickers.${sticker.id}`)}
            aria-label={t(`stickers.${sticker.id}`)}
            data-testid={`sticker-${sticker.id}`}
            onClick={() => insertSticker(sticker)}
            dangerouslySetInnerHTML={{ __html: sticker.svg }}
          />
        ))}
      </Popover.Content>
    </Popover.Root>
  );
};
