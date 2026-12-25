/**
 * The objects the API sends and accepts, with friendly names. Field names match the API and the
 * docs exactly (snake_case), so what you read in a webhook, a log or the docs is what you type.
 *
 * Generated shapes live in ./generated/openapi.ts (`yarn generate`); only what the OpenAPI document
 * can't say precisely is written by hand here.
 */
import type { components } from './generated/openapi';

type Schemas = components['schemas'];
type Override<T, U> = Omit<T, keyof U> & U;

/** Your own key–value pairs (up to 20 string values), returned on the order and in every event. */
export type Metadata = Record<string, string>;

export type OrderStatus = Schemas['PublicOrderDto']['status'];
export type OrderType = Schemas['PublicOrderDto']['type'];
export type StopStatus = Schemas['OrderStopDto']['status'];

export type Order = Override<Schemas['PublicOrderDto'], { object: 'order' }>;
export type OrderStop = Schemas['OrderStopDto'];
export type OrderRider = Schemas['OrderRiderDto'];
export type OrderPricing = Schemas['OrderPricingDto'];
export type OrderCancellation = Schemas['OrderCancellationDto'];
export type OrderTracking = Schemas['OrderTrackingDto'];
/** What a tracking link shows: no phones and no other recipient's address. Safe in a browser. */
export type PublicTracking = Override<Schemas['PublicTrackingDto'], { object: 'tracking' }>;
export type Offer = Schemas['PublicOfferDto'];
export type Quote = Schemas['PublicQuoteDto'];
export type Wallet = Schemas['PublicWalletDto'];
export type WalletTransaction = Schemas['PublicWalletTransactionDto'];
export type FundingSession = Schemas['FundingSessionDto'];
export type FundingAccount = Schemas['PublicFundingAccountDto'];
export type Account = Schemas['PublicAccountDto'];
export type ServiceArea = Schemas['PublicServiceAreaDto'];
export type RiderAvailability = Schemas['RiderAvailabilityDto'];
export type WebhookEndpoint = Schemas['PublicWebhookEndpointDto'];
/** Returned once, when the endpoint is created or its secret rolled: store `secret` safely. */
export type WebhookEndpointWithSecret = Schemas['PublicWebhookEndpointWithSecretDto'];
export type WebhookDelivery = Schemas['WebhookDeliveryDto'];
export type PlatformStatus = Schemas['StatusDto'];
export type ResendEventParams = Schemas['ResendEventRequestDto'];
export type ResendEventResult = Schemas['ResendEventResponseDto'];

/** A pickup or drop-off: the coordinates are what the rider navigates to; the address is their label. */
export type StopInput = Schemas['StopInputDto'];
/**
 * The business a pickup is collected for, shown to riders instead of your account (pickups only).
 * Pickriders copies `logo_url` (an https link to a PNG, JPEG, WebP or GIF of up to 1 MB) to its own
 * storage when the order is made; a link it can't fetch is a 400 on `stops.N.merchant.logo_url`.
 */
export type MerchantInput = Schemas['StopMerchantDto'];
/** Who riders see a pickup is from: the merchant you sent, with Pickriders' copy of its logo, or your account. */
export type OrderStopMerchant = Schemas['OrderStopMerchantDto'];

/** What an order is, as riders read it ("New Food order from Mama Put Kitchen"). `parcel` unless you say otherwise. */
export const ORDER_CATEGORIES = ['food', 'grocery', 'pharmacy', 'parcel', 'documents', 'laundry', 'other'] as const;
export type OrderCategory = (typeof ORDER_CATEGORIES)[number];

export type CreateQuoteParams = Schemas['CreateQuoteRequestDto'];
/** Every pricing field the API takes, loosely typed: what `orders.create` accepts. `PricingParams` allows only what works. */
export type OrderPricingParams = Schemas['OrderPricingRequestDto'];
/** How riders are priced: `fixed` (the default), `bidding` or `auto`. */
export type PricingMode = OrderPricingParams['mode'];
/** auto's strategy: `lowest` takes the lowest offer once `after_s` is up; `first` takes the first offer in range at once. */
export type AutoAcceptStrategy = NonNullable<Schemas['AutoAcceptRequestDto']['strategy']>;
/** auto's strategy (`lowest` by default) and wait in seconds (`after_s`: 60 by default, 15 to 3600). */
export type AutoAcceptParams = Schemas['AutoAcceptRequestDto'];
/** Where an order's pricing mode came from: `order` (the pricing you sent) or `platform` (none sent: fixed). */
export type PricingSource = OrderPricing['source'];

/** The quoted price; the first rider to accept it takes the order. Same as sending no `pricing`. */
export interface FixedPricingParams {
  mode: 'fixed';
}
interface OfferPricingParams {
  /** The most you pay in all (the rider's fee plus the service charge), in kobo (a whole number): at least the quote's price. Held in your wallet until an offer is accepted. */
  max_amount: number;
  /** Riders can't offer less than this percentage of the quoted delivery fee. Defaults to the service area's floor. */
  min_offer_percentage?: number;
}
/** Riders offer a price and you accept one (`orders.offers`). Behind a feature flag: refused while it's off. */
export interface BiddingPricingParams extends OfferPricingParams {
  mode: 'bidding';
  /** The older way to ask for auto with strategy lowest: after this many seconds (15 to 3600) the lowest offer is accepted. The order then reads as auto. */
  auto_accept_after_s?: number;
}
/** Riders offer a price and Pickriders accepts one for you. Behind a feature flag: refused while it's off. */
export interface AutoPricingParams extends OfferPricingParams {
  mode: 'auto';
  auto_accept?: AutoAcceptParams;
  /** The older name for `auto_accept.after_s` (seconds, 15 to 3600); send one or the other, not both. */
  auto_accept_after_s?: number;
}
/**
 * An order's `pricing`, allowing only the combinations the API takes: `max_amount` with bidding and auto,
 * `auto_accept` with auto only. Use it to check yours: `pricing: { mode: 'auto', … } satisfies PricingParams`.
 */
export type PricingParams = FixedPricingParams | BiddingPricingParams | AutoPricingParams;

export type TestOptions = Schemas['TestOptionsDto'];
export type RawCreateOrderParams = Schemas['CreateOrderRequestDto'];

/**
 * Create an order the short way: name the `pickup` and the `dropoff`, and the SDK works out the
 * order type. Several drop-offs make a batch (one pickup, many drop-offs); several pickups make a
 * bulk order (many pickups, one drop-off). Or pass `stops` and `type` as the API takes them.
 */
export type CreateOrderParams =
  | (Omit<RawCreateOrderParams, 'stops' | 'type'> & {
      /** A pickup may name the `merchant` riders see. */
      pickup: StopInput | StopInput[];
      /** No `merchant` on a drop-off: the API refuses it. */
      dropoff: StopInput | StopInput[];
      stops?: never;
      type?: OrderType;
    })
  | (RawCreateOrderParams & { pickup?: never; dropoff?: never });

export type CancelOrderParams = Schemas['DeveloperCancelOrderRequestDto'];
export type RescheduleOrderParams = Schemas['DeveloperRescheduleOrderRequestDto'];
export type UpdateStopParams = Schemas['UpdateStopRequestDto'];
export type AdvanceTestOrderParams = Schemas['AdvanceOrderRequestDto'];
export type FundTestWalletParams = Schemas['FundTestWalletRequestDto'];
export type CreateFundingSessionParams = Schemas['CreateFundingSessionRequestDto'];
export type CreateWebhookEndpointParams = Override<
  Schemas['CreateWebhookEndpointRequestDto'],
  { enabled_events: Array<EventType | '*'> }
>;
export type UpdateWebhookEndpointParams = Override<
  Schemas['UpdateWebhookEndpointRequestDto'],
  { enabled_events?: Array<EventType | '*'> }
>;

/** A page of results. Iterate the list call itself (`for await`) to walk every page. */
export interface List<T> {
  object: 'list';
  data: T[];
  has_more: boolean;
  url: string;
}

export interface ListParams {
  /** 1–100. Default 20. */
  limit?: number;
  /** An object id: the page after it. */
  starting_after?: string;
  /** An object id: the page before it. */
  ending_before?: string;
}

/** `{ gte, lte }`, each a Date, an ISO 8601 string or Unix seconds. */
export interface DateRange {
  gte?: Date | string | number;
  lte?: Date | string | number;
}

export interface ListOrdersParams extends ListParams {
  status?: OrderStatus;
  type?: OrderType;
  reference?: string;
  created?: DateRange;
}

export interface ListEventsParams extends ListParams {
  /** An event type, or a group such as `order.*`. */
  type?: EventType | `${string}.*`;
  created?: DateRange;
}

export interface ListWalletTransactionsParams extends ListParams {
  type?: string;
  created?: DateRange;
}

export interface RiderAvailabilityParams {
  lat: number;
  lng: number;
  service_area: string;
}

// ----- Events --------------------------------------------------------------------------------

export const ORDER_EVENT_TYPES = [
  'order.created',
  'order.searching',
  'order.offer.created',
  'order.offer.expired',
  'order.rider_assigned',
  'order.rider_changed',
  'order.picked_up',
  'order.stop.arrived',
  'order.stop.completed',
  'order.delivered',
  'order.cancelled',
  'order.failed',
] as const;

export const EVENT_TYPES = [...ORDER_EVENT_TYPES, 'wallet.funded', 'wallet.balance_low', 'account.updated'] as const;

export type OrderEventType = (typeof ORDER_EVENT_TYPES)[number];
export type EventType = (typeof EVENT_TYPES)[number];

interface EventBase<Type extends string, Data> {
  object: 'event';
  id: string;
  type: Type;
  /** When it happened, ISO 8601. */
  created: string;
  livemode: boolean;
  data: Data;
}

/** `data.object` is the whole order as it was when the event happened. */
export type OrderEvent<Type extends OrderEventType = OrderEventType> = EventBase<
  Type,
  { object: Order; stop_id?: string; offer?: Offer }
>;
export type WalletFundedEvent = EventBase<'wallet.funded', { object: Wallet; transaction: WalletTransaction }>;
export type WalletBalanceLowEvent = EventBase<'wallet.balance_low', { object: Wallet; threshold: number }>;
export type AccountUpdatedEvent = EventBase<'account.updated', { object: Account }>;
/** Sent by "Send test event" in the dashboard, or `webhookEndpoints.test()`, whatever the endpoint subscribes to. */
export type PingEvent = EventBase<'ping', { object: { object: 'ping'; [key: string]: unknown } }>;

/** Any event Pickriders sends. Narrow it with `event.type`. */
export type PickridersEvent =
  | { [Type in OrderEventType]: OrderEvent<Type> }[OrderEventType]
  | WalletFundedEvent
  | WalletBalanceLowEvent
  | AccountUpdatedEvent
  | PingEvent;

/** What `webhooks.on()` accepts: one type, a group like `order.*`, or `*` for everything. */
export type EventPattern = PickridersEvent['type'] | 'order.*' | 'wallet.*' | '*';

/** The event a pattern matches, so listeners are typed exactly. */
export type EventFor<P extends EventPattern> = P extends '*'
  ? PickridersEvent
  : P extends `${infer Group}.*`
    ? Extract<PickridersEvent, { type: `${Group}.${string}` }>
    : Extract<PickridersEvent, { type: P }>;
