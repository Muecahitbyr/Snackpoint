-- Medium-sized copy (max. 800 px) for product cards on the website: sharp on
-- phones (a card is ~360 px wide at 3x density) but a fraction of the full
-- 1600 px image. Created on first request and stored here; replacing an image
-- clears it, so it is made again from the new picture.
ALTER TABLE media ADD COLUMN medium bytea;
