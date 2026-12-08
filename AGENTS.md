# Security boundaries
- Customer registration writes run through server validation, not browser table inserts, to prevent arbitrary customer records.
- Car-photo writes run through the existing server-validated admin endpoint; public photo reads remain available for fleet display.