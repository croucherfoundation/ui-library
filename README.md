# Croucher centralize css component library

This is the main css library for croucher org websites. It supports the whole styles and standard styling guide for croucher org website. In this project **scss** is the main preprocessing tools for styling. Here are the lists of classes currently avaliable.

## Spacers

| No. | Class names            | Css values | Places to use |
| :-- | :--------------------- | :--------- | :------------ |
| 1.  | mt_viewall_btn_wrapper |            |               |
| 2   | mb_viewall_btn_wrapper |            |               |
| 3   | pt_title               |            |               |
| 4.  | pb_title               |            |               |
| 5.  | pb_standfirst          |            |               |
| 6.  | mb_subtitle            |            |               |
| 7.  | mt_subbox              |            |               |
| 8.  | mb_subbox              |            |               |

---

## Containers and layouts

| No. | Class names              | Places to use                                                     |
| :-- | :----------------------- | :---------------------------------------------------------------- |
| 1.  | card_container                 | cards column layout container ......\[3:lg,2:sm,1:base] grid layout                  |
| 2.  | card_container--trustees       | cards column layout container ......\[4:xl,3:md,2:sm,1:base] grid layout             |
| 3.  | card_container--latest-stories | homepage Latest stories container ...\[4:lg,2:sm,1:base] direct 2-to-4 grid layout   |

---

## Cards

| No. | Class names  | Places to use                                  |
| :-- | :----------- | :--------------------------------------------- |
| 1.  | default_card | default croucher card with image and body text |
| 2.  | trustee_card |                                                |

### Sample usage

```html
<a href="#" class="default_card">
  <div class="img_container">
    <img
      src="https://fastly.picsum.photos/id/0/5000/3333.jpg?hmac=_j6ghY5fCfSD6tvtcV74zXivkJSPIfR9B8w34XeQmvU"
      alt=""
    />
    <div class="card_badge">Lorem, ipsum dolor.</div>
  </div>
  <div class="body_container">
    <h3 class="card_title">Lorem ipsum dolor sit amet.</h3>
    <p class="card_desc">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum magnam,
      autem voluptas illo excepturi maxime reprehenderit amet earum vero
      deleniti odio quia possimus totam illum ipsam consequatur doloremque,
      aperiam modi a omnis voluptatum debitis aliquid? Nemo repudiandae sit
      recusandae molestias.
    </p>
  </div>
</a>
```

---

### Buttons

| No. | Class names           | Css values | Places to use |
| :-- | :-------------------- | :--------- | :------------ |
| 1.  | croucher-standard-btn |            |               |
| 2.  | viewall_btn           |            |               |
| 3.  | viewall_btn           |            |               |
| 4.  | modal-btn             |            |               |
| 5.  | view-all-btn          |            |               |

## Universal modal

See the [universal modal standard](docs/universal-modal.md) for scrolling, close controls, actions and release verification.

## Brand colour regression tests

In a standalone library checkout, install the development dependencies and run
`npm test` with Node 22 or newer. This checks the generated palette and compiles
the Foundation and Science Week styles in the same import order as the sites.

Use `$cds-site-accent` for shared brand accents. Foundation follows the nearest
`.light` or `.dark` container and defaults to light. Science Week uses magenta.
Use `$cds-red-ink` for an explicitly red control and `$croucher-red` for the
fixed seal colour. Keep error and status treatments separate.
