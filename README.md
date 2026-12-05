# Node.js Code Review + Live Coding Assessment

**Scenario:** This is a simplified backend for a Web3 real estate platform. Each property is represented by a fixed number of fractional-ownership tokens, which users can reserve for a stated USD price. All information is mock data: no real funds, real property rights, blockchain transactions, or wallet authentication are involved.

## Format

- **5 minutes:** Read the code in `data.js`, `investmentService.js`, and `app.js`.
- **Review discussion:** Answer three questions from the interviewer.
- **10–15 minutes:** Complete the live coding task below **by editing `investmentService.js` only**.
- No npm install, server startup, terminal commands, or execution are required.

## Live coding task: Implement `reserveTokens`

Implement the existing `reserveTokens({ propertyId, wallet, tokens })` function in `investmentService.js`.

Requirements:
1. If the property does not exist, return `{ error: 'PROPERTY_NOT_FOUND' }`.
2. If `wallet` is not a non-empty string (after trimming spaces), return `{ error: 'INVALID_WALLET' }`.
3. If `tokens` is not a positive integer, return `{ error: 'INVALID_TOKEN_AMOUNT' }`.
4. If the number of requested tokens exceeds remaining availability, return `{ error: 'INSUFFICIENT_TOKENS' }`.
5. Otherwise add one record to the existing `investments` array with an `id` in the form `inv-${nextNumber}` (for example, `inv-004`), `propertyId`, trimmed `wallet`, and `tokens`. Use `inv-004` for the first successful new investment in the supplied dataset, then `inv-005`, etc. You may derive the next number from the current array length for this exercise.
6. Return `{ id, propertyId, wallet, tokens, costUsd, remainingTokens }` for a successful reservation. `costUsd` is `tokens * tokenPriceUsd` and `remainingTokens` is the available token count after reservation.
7. **On every error, leave the `investments` array unchanged.**

## Example

With the supplied data, `p-101` has 700 available tokens. A successful call with:

```js
reserveTokens({ propertyId: 'p-101', wallet: '  0x123  ', tokens: 20 })
```

should return:

```js
{
  id: 'inv-004',
  propertyId: 'p-101',
  wallet: '0x123',
  tokens: 20,
  costUsd: 2000,
  remainingTokens: 680
}
```

This assessment uses synchronous in-memory data for speed. Real-money reservations require persistent storage, transaction isolation, identity verification, and payment/on-chain settlement checks.
