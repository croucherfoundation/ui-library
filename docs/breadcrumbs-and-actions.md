# Breadcrumbs and grey commands

[CDS review example](https://www.figma.com/design/1mgZOmQ95rXWDWYMStfU7l?node-id=969-3) · [Trail](https://www.figma.com/design/1mgZOmQ95rXWDWYMStfU7l?node-id=106-389) · [Command](https://www.figma.com/design/1mgZOmQ95rXWDWYMStfU7l?node-id=165-1133)

Use Marr Sans 16px with 24px line height. Show the breadcrumb from two linked ancestors onwards. Omit the current page. Render the divider once between neighbours. Keep ordinary ancestors, dividers and the words “Part of” at 400. Give the linked collection, series or programme name weight 600. The same relationship applies on preview cards. Use the existing CDS text and icon subtle-link variables, both Neutral 500 (#808080).

CMS renders CroucherBreadcrumbs with BreadcrumbPartOf. Publishing renders shared/_breadcrumb.html.haml. Both consume _croucher/breadcrumb/_breadcrumb.scss. Use .cds-part-of for card attributions and .cds-part-of-name for a name inside a card link. Keep the original link destination and avoid nested anchors. Preserve inverse card hover states.

Use the CDS subtle-link role for grey command labels and icons, including the resting Save and Update states. Keep active Save green and Update purple. Monochrome icons inherit currentColor. Select by command role, never by label or by the pencil glyph. Preserve existing permission guards, click handlers and destinations. Global navigation, body copy and heading links remain separate.

Before release check public and staff views, direct and collapsed ancestors, long labels, the ASI gear and both pencils, the News series link, preview cards, editor states and narrow widths. Update both application submodule pins to the same reviewed UI revision.
