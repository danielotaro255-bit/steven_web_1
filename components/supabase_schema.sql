-- ============================================================
-- SUPABASE SQL SCHEMA — Steven Universe Characters
-- ລັນໃນ Supabase > SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS characters (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  gem_type    TEXT        NOT NULL,
  weapon      TEXT        NOT NULL DEFAULT 'Unknown',
  description TEXT        NOT NULL DEFAULT '',
  image_url   TEXT        NOT NULL DEFAULT '',
  gem_color   TEXT        NOT NULL DEFAULT '#a855f7',
  gem_emoji   TEXT        NOT NULL DEFAULT '💎',
  affiliation TEXT        NOT NULL DEFAULT 'Other'
              CHECK (affiliation IN ('Crystal Gems', 'Homeworld', 'Independent', 'Other')),
  abilities   TEXT[]      NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read characters"
  ON characters FOR SELECT USING (true);

ALTER PUBLICATION supabase_realtime ADD TABLE characters;

-- ── Seed Data ────────────────────────────────────────────────────────────────
INSERT INTO characters (name, gem_type, weapon, description, image_url, gem_color, gem_emoji, affiliation, abilities)
VALUES
(
  'Steven Universe', 'Rose Quartz / Pink Diamond', 'Rose Shield',
  'ລູກຊາຍຂອງ Rose Quartz ແລະ Greg. Gem ເຄິ່ງ Human ທີ່ມີຄວາມສາມາດປົວເຊົາ ແລະ ສ້າງ Shield ປ້ອງກັນ.',
  '', '#f9a8d4', '⭐', 'Crystal Gems',
  ARRAY['Half-Gem', 'Shield', 'Healing', 'Fusion', 'Plant Control']
),
(
  'Garnet', 'Ruby + Sapphire Fusion', 'Gauntlets',
  'ຫົວໜ້າ Crystal Gems. Fusion ຂອງ Ruby ແລະ Sapphire. ເຫັນອານາຄົດ ແລະ ຄວບຄຸມໄຟຟ້າ.',
  '', '#7c3aed', '💜', 'Crystal Gems',
  ARRAY['Future Vision', 'Gauntlets', 'Leader', 'Electricity']
),
(
  'Pearl', 'Pearl', 'Spear',
  'Crystal Gem ທີ່ມີຄວາມສາມາດດ້ານການຮົບ ແລະ ການຄິດ. Holographic Projector ໃນ Gem.',
  '', '#bae6fd', '🔵', 'Crystal Gems',
  ARRAY['Spear', 'Holograms', 'Swordfight', 'Fusion']
),
(
  'Amethyst', 'Amethyst', 'Whip',
  'Crystal Gem ທີ່ເກີດຢູ່ Earth. ມີລັກສະນະຫຼິ້ນ ແລະ Shapeshift ໄດ້ດີ.',
  '', '#86efac', '💚', 'Crystal Gems',
  ARRAY['Whip', 'Shapeshifting', 'Wild', 'Spin Dash']
),
(
  'Peridot', 'Peridot', 'Limb Enhancers',
  'Gem Technician ຈາກ Homeworld ທີ່ຮ່ວມກັບ Crystal Gems. ໃຊ້ Ferrokinesis ໄດ້.',
  '', '#86efac', '💛', 'Crystal Gems',
  ARRAY['Ferrokinesis', 'Tech', 'Limb Enhancers']
),
(
  'Lapis Lazuli', 'Lapis Lazuli', 'Water Wings',
  'Gem ທີ່ຖືກ Trap ໃນ Mirror ຫຼາຍພັນປີ. ຄວບຄຸມນ້ຳໄດ້ຢ່າງ Strong.',
  '', '#38bdf8', '💎', 'Independent',
  ARRAY['Hydrokinesis', 'Wings', 'Mirror', 'Ocean Control']
),
(
  'Rose Quartz', 'Pink Diamond (Disguise)', 'Rose Shield',
  'ຜູ້ກໍ່ຕັ້ງ Crystal Gems ທີ່ເຄີຍປ່ຽນຕົນເອງເປັນ Rose Quartz. ແມ່ຂອງ Steven.',
  '', '#fda4af', '🌸', 'Crystal Gems',
  ARRAY['Healing', 'Shield', 'Shield Rose', 'Plant Control']
),
(
  'Ruby', 'Ruby', 'Gauntlet',
  'ເຄິ່ງໜຶ່ງຂອງ Garnet. ມີ Passion ແລະ ຄວາມຮ້ອນ. ຮັກ Sapphire ຫຼາຍ.',
  '', '#f87171', '❤️', 'Crystal Gems',
  ARRAY['Gauntlet', 'Heat', 'Passionate', 'Fusion']
);
