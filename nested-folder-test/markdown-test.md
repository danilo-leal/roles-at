# Markdown Test File

This file contains all standard Markdown elements for testing purposes.

---

## Headings

# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6

---

## Text Formatting

This is **bold text** and this is also __bold text__.

This is *italic text* and this is also _italic text_.

This is ***bold and italic*** text.

This is ~~strikethrough~~ text.

This is `inline code` within a sentence.

---

## Blockquotes

> This is a simple blockquote.

> This is a multi-line blockquote.
> It spans multiple lines.
>
> And can have multiple paragraphs.

> Nested blockquotes
>> Can go deeper
>>> And even deeper

---

## Lists

### Unordered Lists

- Item 1
- Item 2
  - Nested item 2.1
  - Nested item 2.2
    - Deeply nested item
- Item 3

* Alternative bullet style
* Another item

+ Plus sign also works
+ Another plus item

### Ordered Lists

1. First item
2. Second item
   1. Nested numbered item
   2. Another nested item
3. Third item

1. Numbers don't have to be sequential
1. Markdown will auto-number
1. Like this

### Task Lists

- [x] Completed task
- [ ] Incomplete task
- [ ] Another todo item
  - [x] Nested completed task
  - [ ] Nested incomplete task

---

## Links

[Inline link](https://example.com)

[Inline link with title](https://example.com "Example Website")

[Reference link][1]

[Named reference link][example-site]

Autolink: <https://example.com>

Email link: <email@example.com>

[1]: https://example.com
[example-site]: https://example.com "Example Site"

---

## Images

![Alt text for image](https://via.placeholder.com/150 "Image Title")

![Reference style image][placeholder]

[placeholder]: https://via.placeholder.com/100 "Placeholder Image"

---

## Code Blocks

### Inline Code

Use `console.log()` to print to the console.

### Fenced Code Blocks

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("World");
```

```python
def greet(name):
    print(f"Hello, {name}!")

greet("World")
```

```rust
fn main() {
    println!("Hello, World!");
}
```

### Indented Code Block

    function example() {
        return "This is indented code";
    }

---

## Tables

### Simple Table

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

### Aligned Table

| Left Aligned | Center Aligned | Right Aligned |
|:-------------|:--------------:|--------------:|
| Left         | Center         | Right         |
| Text         | Text           | Text          |
| More         | More           | More          |

---

## Horizontal Rules

Three or more hyphens:

---

Three or more asterisks:

***

Three or more underscores:

___

---

## HTML Elements

<details>
<summary>Click to expand</summary>

This content is hidden by default and can be expanded.

- Hidden item 1
- Hidden item 2

</details>

<kbd>Ctrl</kbd> + <kbd>C</kbd> to copy.

This is <sub>subscript</sub> and this is <sup>superscript</sup>.

<mark>Highlighted text</mark>

---

## Escaping Characters

\*This text is surrounded by literal asterisks\*

\# This is not a heading

\[This is not a link\](https://example.com)

---

## Footnotes

Here is a sentence with a footnote[^1].

Another sentence with a named footnote[^note].

[^1]: This is the first footnote.
[^note]: This is a named footnote with more details.

---

## Definition Lists

Term 1
: Definition for term 1

Term 2
: Definition for term 2
: Another definition for term 2

---

## Abbreviations

The HTML specification is maintained by the W3C.

*[HTML]: Hyper Text Markup Language
*[W3C]: World Wide Web Consortium

---

## Emoji

:smile: :rocket: :thumbsup: :heart:

Unicode emoji: 😀 🚀 👍 ❤️

---

## Math (if supported)

Inline math: $E = mc^2$

Block math:

$$
\frac{n!}{k!(n-k)!} = \binom{n}{k}
$$

---

## Line Breaks

This line ends with two spaces  
to create a line break.

This line uses a backslash\
for a line break.

---

## Paragraphs

This is the first paragraph. It contains multiple sentences that flow together naturally.

This is the second paragraph. Paragraphs are separated by blank lines.

---

## Comments

<!-- This is an HTML comment that won't be rendered -->

[//]: # (This is another way to add comments in Markdown)

---

## End of Test File

This concludes the Markdown test file containing all standard elements.