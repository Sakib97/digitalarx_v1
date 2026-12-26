/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.sql(
    "ALTER TABLE about ALTER COLUMN web_page SET DEFAULT 'https://example.com';"
  );
  pgm.sql(
    "UPDATE about SET web_page = 'https://example.com' WHERE web_page IS NULL OR web_page = '';"
  );
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(
    "ALTER TABLE about ALTER COLUMN web_page DROP DEFAULT;"
  );
};
