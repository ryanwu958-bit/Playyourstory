# PlayYourStory

[playyourstory.org](https://playyourstory.org) runs on the playyourstory Cloudflare Worker. GitHub main is the production source. Cloudflare builds with `npx wrangler deploy` at the repository root. Both domain names use the same Worker. The www hostname redirects to the root so a buyer returns to the same browser storage after checkout.

## Files

The storefront, Lantern Flight editor and 106 games are in dist. Keep flight-links.js tuple ordering stable and preserve the older game.html and Gift-Studio.html players. The new editor reads old browser drafts. A published gift is a fixed snapshot. The browser encrypts each order with its own key and retains the key locally and in the share link fragment. A recipient needs the entire link. Save the offline copy before clearing site data.

## Checkout

One game costs $11.99 USD before applicable taxes. Managed Payments is configured on the Stripe Payment Link. Checkout sends the random order ID as client_reference_id. A signed event marks a matching order paid once. The redirect alone cannot unlock a gift. Buyer names from the game, memories, and letters never go into Stripe metadata.

The D1 binding is DB. The schema in orders.sql has already been applied to the production database. Use a separate D1 database for local development. Run npm test on Node 24 for local verification without payment credentials. Keep signing secrets in the Worker’s encrypted secret settings. Never commit a credential.

Use Stripe snapshot events checkout.session.completed and checkout.session.async_payment_succeeded for https://playyourstory.org/api/stripe/webhook. Set the matching signing secret as STRIPE_WEBHOOK_SECRET. In test mode, visit /?sandbox=1#create to exercise checkout. Ordinary visitors only see the preview. Use /?sandbox=0 to leave test mode. The link should redirect to https://playyourstory.org/#return. Only distribute links made by the editor, never the bare Stripe URL.

After merchant activation and sandbox verification, replace the payment link URL, payment link ID, mode and signing secret with a matching live set. Verify pricing, tax treatment, and business details before accepting sales. Use one item with a fixed quantity of one. Keep discounts and shipping disabled.
