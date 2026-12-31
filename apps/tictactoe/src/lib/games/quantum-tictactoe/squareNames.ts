export const rowNames = ['upper', 'middle', 'lower'] as const;
export const columnNames = ['left', 'center', 'right'] as const;

export type SquareName = `${(typeof rowNames)[number]} ${(typeof columnNames)[number]} square`;
