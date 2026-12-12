export const SOCKET_EVENTS = {
    NEW_REQUEST: 'new_request',
    NEW_BID: 'bid:new',
    BID_ACCEPTED: 'bid:accepted',
    BID_REJECTED: 'bid:rejected',
    ORDER_UPDATED: 'order:updated',
    MESSAGE_NEW: 'message:new',
} as const