# CMS and Science Week

The default Sass output follows CMS c23c1d7. Science Week must set
`$cds-csw-site: true;` before importing the library in every compilation.
Set this once in the application's src/assets/styles/definitions.scss, which
Next injects before each Sass entry. This preserves da9a448 including its
palette, navigation breakpoint, event cards, controls and search title.

The switch preserves existing differences for review. It does not establish
that every legacy difference is a permanent design decision. Keep future
common corrections in shared rules. Review any change to the rendered output
with the relevant project before removing a condition.

Use the app roots with dependencies installed and separate copies of the two
original pins to check the combined main and search output.

```sh
node scripts/check-site-css.cjs /path/to/cms /path/to/csw-front-end /path/to/c23c1d7 /path/to/da9a448
node scripts/build-palette.cjs --check
node scripts/build-checkbox.cjs --check
node scripts/build-content-links.cjs --check
```

Keep other applications pinned. The default follows CMS, including its
calendar and filter scripts, which Science Week does not import. Apps using
different revisions need their own comparisons before adopting this one.
