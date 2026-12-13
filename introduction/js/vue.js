/* ==========================================================================
   vue.js — Vue 3 Components for Picture Gallery (v-for) & Guestbook Form
   ========================================================================== */

(function () {
  if (typeof Vue === 'undefined') return;

  /* ------------------------------------------------------------------------
     0. About Me Upper-Right Profile Photo Vue Component
     ------------------------------------------------------------------------ */
  const aboutProfileMount = document.getElementById('aboutProfileApp');
  if (aboutProfileMount) {
    const aboutProfileApp = Vue.createApp({
      data() {
        return {
          profileSrc: 'images/profile-pic.jpg',
          profileAlt: 'Ralph Tonogbanua'
        };
      }
    });

    aboutProfileApp.component('profile-photo-card', {
      props: ['src', 'alt'],
      template: `
        <figure class="hero-profile-card mb-0">
          <img
            v-bind:src="src"
            v-bind:alt="alt"
            class="hero-profile-img"
          >
        </figure>
      `
    });

    aboutProfileApp.mount('#aboutProfileApp');
  }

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
            { url: 'My%20pic.jpg', alt: 'Gallery Photo 1' },
            { url: 'images/gallery-02.jpg', alt: 'Gallery Photo 2' },
            { url: 'images/gallery-03.jpg', alt: 'Gallery Photo 3' },
            { url: 'images/gallery-04.jpg', alt: 'Gallery Photo 4' },
            { url: 'images/gallery-05.jpg', alt: 'Gallery Photo 5' },
            { url: 'images/gallery-06.jpg', alt: 'Gallery Photo 6' },
            { url: 'images/gallery-07.jpg', alt: 'Gallery Photo 7' },
            { url: 'images/gallery-08.jpg', alt: 'Gallery Photo 8' },
            { url: 'images/gallery-09.jpg', alt: 'Gallery Photo 9' },
            { url: 'images/gallery-10.jpg', alt: 'Gallery Photo 10' },
            { url: 'images/gallery-11.jpg', alt: 'Gallery Photo 11' },
            { url: 'images/gallery-12.jpg', alt: 'Gallery Photo 12' },
            { url: 'images/gallery-13.jpg', alt: 'Gallery Photo 13' },
            { url: 'images/gallery-14.jpg', alt: 'Gallery Photo 14' },
            { url: 'images/gallery-15.jpg', alt: 'Gallery Photo 15' }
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
