/** Wait before a hovered or focused card starts its preview, so passing over cards starts nothing. */
export const PREVIEW_DELAY_MS = 250;

/** How long each screenshot stays when a project previews its screenshots instead of a clip. */
export const PREVIEW_SHOT_MS = 1100;

/** Most screenshots one preview goes through after the cover. */
export const PREVIEW_SHOT_LIMIT = 4;

/** Leaves only the screen's middle line, so exactly one card at a time previews on touch screens. */
export const PREVIEW_CENTRE_MARGIN = '-50% 0px -50% 0px';

/** Devices without a mouse, where the card in the middle of the screen previews instead of the hovered one. */
export const NO_HOVER_QUERY = '(hover: none)';
