# pickriders

## 0.2.0

### Minor Changes

- 6d7ff96: Choose how riders are priced on each order, and show riders who an order is from.

  - `pricing.mode` is `fixed` (the default), `bidding` or `auto`. Auto takes `auto_accept: { strategy: 'lowest' | 'first', after_s }`: Pickriders accepts the lowest offer once `after_s` is up, or the first offer inside your range at once. Bidding and auto need `max_amount`, and are refused while they're not available on your account. The older `mode: 'bidding'` with `auto_accept_after_s` still works and reads as auto with strategy `lowest`.
  - New types: `PricingParams` (only the combinations the API takes, for `satisfies`), `FixedPricingParams`, `BiddingPricingParams`, `AutoPricingParams`, `AutoAcceptParams`, `AutoAcceptStrategy`, `PricingMode` and `PricingSource`.
  - An order's `pricing` now says which mode applied, its `strategy` and its `source` (`order` or `platform`).
  - A pickup stop takes an optional `merchant` (`MerchantInput`: `name`, `logo_url`, `branch`), shown to riders instead of your account. An empty `branch` reads as none. Pickriders copies the logo to its own storage when the order is created, not when you quote, so a logo link it can't fetch fails `orders.create` (a 400 on the stop's `merchant.logo_url`, or on `quote_id`). A `merchant` on a drop-off is refused. Orders return it on each pickup (`OrderStopMerchant`), and tracking pages as `merchant`.
  - Orders take an optional `category` (`OrderCategory`, listed in `ORDER_CATEGORIES`): `parcel` unless you send another.

## 0.1.1

### Patch Changes

- 95a0be2: Types come from the corrected Developer API document: order `metadata` is an object of strings, an event's `type` is the list of event types, and list responses are the `{ object: 'list', data, has_more, url }` object the API sends.
