/**
 * Renders the interactive Contact Form component.
 */
export const ContactForm = () => `
  <form>
    <div>
      <label>01 / NAME<input required placeholder="YOUR NAME" name="name"></label>
      <label>02 / EMAIL<input type="email" required placeholder="YOU@COMPANY.COM" name="email"></label>
    </div>
    <label>03 / SERVICE
      <select name="service">
        <option>PRODUCT DESIGN</option>
        <option>WEBSITE DESIGN</option>
        <option>DESIGN SYSTEM</option>
        <option>UX AUDIT</option>
      </select>
    </label>
    <label>04 / PROJECT
      <textarea required rows="5" placeholder="TELL ME ABOUT THE PROJECT, GOALS AND TIMELINE" name="project"></textarea>
    </label>
    <button class="submit">SEND INQUIRY ↗</button>
    <p class="form-note"></p>
  </form>
`;
