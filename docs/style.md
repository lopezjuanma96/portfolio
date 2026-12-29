# Style

## Every project

These come from reviewing LACH, WOCH and Echo Party. They are about being understood, not about looking alike.

**Text**

1. A page is called the same in its title and in the menu.
2. A button says what it does: "Delete login", not "OK".
3. If a sentence does not help to decide something or explain a consequence, remove it.
4. An error says what failed and what to do next.
5. Dates, times and amounts are written one way in the whole project.
6. No internal names on screen: "Sign in again", not "active unbound".

**Reading**

7. Text has a contrast of at least 4.5:1. Large text, 3:1.
8. Five text sizes, and nothing under 14 px. In a dense table, 12.
9. Colour means something: a client, a state, a warning. It is never the only sign.
10. Highlight what needs attention, not what is fine.

**Behaviour**

11. Loading, empty, failed and not set up are four different screens. Never show a zero that is not known yet.
12. The first thing on a page is what the user came to do.
13. One main button per page.
14. What can be undone happens at once and offers Undo. What cannot asks first, and says what is lost.
15. A choice that shares something with others names who will get it.
16. Everything works with the keyboard, or with the controller in a game. The focus can always be seen, also on something already selected.
17. Dialogs take the focus, close with Escape and give the focus back.
18. It works in a narrow window, with long names and with many items. Try it with twelve, not with three.
19. Movement explains a change. It stops for people who ask for less movement.

`tokens.css` gives values for 7, 8, 16 and 19.

## Only CHST

- **Logo of an app:** CH in white on `#1d2226`, always the same, always below. The top half has the app's colour, two letters and one object. Four letters from 32 px up, one letter at 24 px and below.
- **Logo of CHST:** the same CH, but above, as the lid of a brown chest with a brass clasp. It has no letters at 24 px and below.
- **The object says what the app is for.** One per app. It comes out of the top, and may have a detail on the line between the halves, as long as it does not touch the letters.
- **Names** have four letters and end in CH. Only CHST starts with it.
- **A short joke goes with the name**, after a dash: "LACH – a browsafolio". Below it, a plain sentence that says what the app does.
- **On dark backgrounds** the CH half gets a thin light edge, or it disappears.
- **Letters:** Sofia Sans for text and Sofia Sans Condensed for headings. Both are in `public/fonts`.
- **Voice:** plain and short. Tools get out of the way.
- **Colours:** brown `#8a4b2a` for CHST, slate `#4a5966` for LACH, sky `#a7c7ff` for WOCH, amber `#f2b84b` for SECH (a proposal). In LACH the other colours are clients, so its own is a neutral.

The switch between logos is for pages that show several apps. Inside an app, its logo stays still.

## Not shared

- **Echo Party:** its pixel art, palette, capitals and borders are in its own `docs/art-direction.md`. Of this page it only follows "Every project".
- **LACH:** folders and client colours belong to LACH.
- **Layout and components:** each app has its own. They would be worth sharing when two apps need the same one.
