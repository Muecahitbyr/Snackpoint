-- Optional link to the product on another website (shop, manufacturer), so the
-- team knows what is meant. Only shown in the admin panel, never publicly.
ALTER TABLE product_wishes ADD COLUMN link text NOT NULL DEFAULT '' CHECK (length(link) <= 500);
