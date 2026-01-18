/**
 * Nova Toast System
 * A modern, lightweight, and fluid notification library.
 */
const nova = {
    settings: {
        position: 'bottom-right',
        duration: 4000,
        maxStack: 3,
        showIcon: true,
        showProgressBar: true,
        animation: 'bounce', // Options: 'bounce', 'tada', etc.
        theme: 'light', // Options: 'light', 'dark'
        pauseOnHover: true
    },

    /**
     * Internal: Generates a unique ID for each toast
     */
    _generateId: () => Math.random().toString(36).substr(2, 9),

    /**
     * Main method to display a toast
     */
    show(message, options = {}) {
        const id = options.id || this._generateId();
        const {
            type = 'info',
            pos = this.settings.position,
            anim = this.settings.animation,
            theme = this.settings.theme,
            duration = this.settings.duration,
            action = null, // Format: { text: 'Undo', callback: () => {} }
        } = options;

        const container = this._getOrCreateContainer(pos);
        this._checkStackLimit(container);

        // Check if a toast with this ID already exists (for updates)
        let toast = document.querySelector(`[data-nova-id="${id}"]`);
        const isUpdate = !!toast;

        if (!toast) {
            toast = document.createElement('div');
            toast.setAttribute('data-nova-id', id);
            container.appendChild(toast);
        }

        // Apply classes
        toast.className = `nova-toast ${isUpdate ? '' : 'new'} anim-${anim} type-${type} theme-${theme}`;

        // Handle Icon / Loading Spinner
        let iconHTML = '';
        if (type === 'loading') {
            iconHTML = `<div class="nova-spinner"></div>`;
        } else if (this.settings.showIcon) {
            iconHTML = `<span class="icon" style="margin-right:12px;">${this._getIcon(type)}</span>`;
        }

        // Handle Progress Bar
        const progressHTML = (this.settings.showProgressBar && duration !== Infinity) ?
            `<div class="nova-progress"><div class="nova-progress-bar" style="animation-duration: ${duration}ms"></div></div>` : '';

        // Handle Action Button
        const actionHTML = action ? `<button class="nova-btn" id="btn-${id}">${action.text}</button>` : '';

        // Inject Content
        toast.innerHTML = `
            ${iconHTML}
            <div style="flex-grow: 1;">${message}</div>
            <div class="nova-action">${actionHTML}</div>
            ${progressHTML}
        `;

        // Action Button Event
        if (action) {
            toast.querySelector(`#btn-${id}`).onclick = (e) => {
                e.stopPropagation();
                action.callback();
                this._removeToast(toast);
            };
        }

        // Auto-remove Timer management
        if (toast.timer) clearTimeout(toast.timer);
        if (duration !== Infinity) {
            toast.timer = setTimeout(() => this._removeToast(toast), duration);
        }

        // Pause on Hover logic
        if (this.settings.pauseOnHover && duration !== Infinity) {
            let remaining = duration;
            let start = Date.now();

            toast.onmouseenter = () => {
                clearTimeout(toast.timer);
                remaining -= Date.now() - start;
            };

            toast.onmouseleave = () => {
                start = Date.now();
                toast.timer = setTimeout(() => this._removeToast(toast), remaining);
            };
        }

        // Handle new toast entrance class removal
        if (!isUpdate) {
            requestAnimationFrame(() => {
                setTimeout(() => toast.classList.remove('new'), 600);
            });
        }

        return id;
    },

    /**
     * Promise handler for Async operations (AJAX, Fetch)
     */
    promise(promise, options = {}) {
        const id = this.show(options.loading || 'Loading...', {
            ...options,
            type: 'loading',
            duration: Infinity
        });

        promise.then((data) => {
            const successMsg = typeof options.success === 'function' ? options.success(data) : options.success;
            this.show(successMsg || 'Success!', {
                ...options,
                id: id,
                type: 'success',
                duration: this.settings.duration
            });
        }).catch((err) => {
            const errorMsg = typeof options.error === 'function' ? options.error(err) : options.error;
            this.show(errorMsg || 'An error occurred!', {
                ...options,
                id: id,
                type: 'error',
                duration: this.settings.duration
            });
        });

        return id;
    },

    /**
     * Removes a toast with a smooth animation
     */
    _removeToast(toast) {
        if (!toast || toast.classList.contains('removing')) return;
        toast.classList.add('removing');
        toast.style.opacity = '0';
        toast.style.transform = 'scale(0.8) translateY(20px)';
        toast.style.filter = 'blur(10px)';

        setTimeout(() => {
            const parent = toast.parentElement;
            toast.remove();
            // Remove container if empty
            if (parent && !parent.hasChildNodes()) parent.remove();
        }, 500);
    },

    /**
     * Enforces the maximum number of visible toasts
     */
    _checkStackLimit(container) {
        const active = container.querySelectorAll('.nova-toast:not(.removing)');
        if (active.length >= this.settings.maxStack) this._removeToast(active[0]);
    },

    /**
     * Finds or creates the fixed container for a position
     */
    _getOrCreateContainer(pos) {
        let c = document.querySelector(`.nova-group.pos-${pos}`);
        if (!c) {
            c = document.createElement('div');
            c.className = `nova-group pos-${pos}`;
            document.body.appendChild(c);
        }
        return c;
    },

    /**
     * Returns the icon indicator for each type
     */
    _getIcon(type) {
        const icons = { success: '●', error: '●', warning: '●', info: '●' };
        return icons[type] || '●';
    },

    // Shortcuts for quick use
    success(m, o) { return this.show(m, { ...o, type: 'success' }); },
    error(m, o) { return this.show(m, { ...o, type: 'error' }); },
    info(m, o) { return this.show(m, { ...o, type: 'info' }); }
};
