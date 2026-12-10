/* ==========================================================================
   vue.js — Vue 3 Components for Picture Gallery (v-for) & Guestbook Form
   ========================================================================== */

(function () {
  if (typeof Vue === 'undefined') return;

  /* ------------------------------------------------------------------------
     1. Picture Gallery Vue App & Component (based on W3Schools v-for pattern)
     Add more photo objects to galleryPhotos below whenever you attach photos.
     ------------------------------------------------------------------------ */
  const galleryMount = document.getElementById('galleryApp');
  if (galleryMount) {
    const galleryApp = Vue.createApp({
      data() {
        return {
          galleryPhotos: [
            {
              url: 'My%20pic.jpg',
              alt: 'Gallery Photo 1'
            }
            // Add more photos later like:
            // { url: 'images/photo-2.jpg', alt: 'Gallery Photo 2' }
          ]
        };
      }
    });

    galleryApp.component('gallery-photo-card', {
      props: ['photo'],
      template: `
        <figure class="gallery-photo-card mb-0">
          <img
            v-bind:src="photo.url"
            v-bind:alt="photo.alt || 'Gallery photo'"
            class="gallery-photo-img"
          >
        </figure>
      `
    });

    galleryApp.mount('#galleryApp');
  }

  /* ------------------------------------------------------------------------
     2. Survey / Comments / Guestbook Form Vue App & Component
        (adapted from W3Schools tryvue_forms_shoppingList3)
     ------------------------------------------------------------------------ */
  const guestbookMount = document.getElementById('guestbookApp');
  if (guestbookMount) {
    const guestbookApp = Vue.createApp({
      data() {
        return {
          isExpanded: false,
          visitorName: '',
          visitorRating: 1,
          visitorComment: '',
          isHighlighted: false,
          guestbookEntries: []
        };
      },
      methods: {
        toggleGuestbook() {
          this.isExpanded = !this.isExpanded;
        },
        addEntry() {
          const cleanName = this.visitorName.trim();
          const cleanComment = this.visitorComment.trim();
          if (!cleanName || !cleanComment) return;

          const ratingNum = Math.min(5, Math.max(1, Number(this.visitorRating) || 1));
          const now = new Date();
          const formattedDate = now.toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });

          this.guestbookEntries.unshift({
            name: cleanName,
            rating: ratingNum,
            comment: cleanComment,
            highlighted: this.isHighlighted,
            date: formattedDate
          });

          this.visitorName = '';
          this.visitorRating = 1;
          this.visitorComment = '';
          this.isHighlighted = false;
        }
      }
    });

    guestbookApp.component('guestbook-entry-card', {
      props: ['entry'],
      template: `
        <article
          class="guestbook-entry-card"
          v-bind:class="{ 'is-highlighted': entry.highlighted }"
        >
          <div class="guestbook-entry-top">
            <div class="guestbook-entry-author-wrap">
              <strong class="guestbook-entry-author">{{ entry.name }}</strong>
              <span v-if="entry.highlighted" class="guestbook-highlight-badge">Highlighted</span>
            </div>
            <span class="guestbook-entry-rating" v-bind:aria-label="'Rating ' + entry.rating + ' out of 5'">
              {{ entry.rating }} / 5 ★
            </span>
          </div>
          <p class="guestbook-entry-comment mb-1">{{ entry.comment }}</p>
          <span class="guestbook-entry-date">{{ entry.date }}</span>
        </article>
      `
    });

    guestbookApp.mount('#guestbookApp');
  }
})();
