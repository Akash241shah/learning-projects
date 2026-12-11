
import "./JobModal.css";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

function JobModal({ job, onClose }) {

    const closeButtonRef = useRef(null);
    const modalRef = useRef(null);

    // Effect 1: Escape key functionality

    useEffect(() => {
        function handleKeyDown(e) {

            // Close modal using Escape
            if (e.key === "Escape") {
                onClose();
                return;
            }

            // Handle keyboard navigation
            if (e.key === "Tab") {

                const focusableElements =
                    modalRef.current?.querySelectorAll(
                        "button:not([disabled])"
                    );

                if (!focusableElements?.length) return;

                const firstElement = focusableElements[0];

                const lastElement =
                    focusableElements[focusableElements.length - 1];

                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);


    // Effect 2: Prevent background scrolling
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    // Effect 3: Manage keyboard focus
    useEffect(() => {
        const previousFocus = document.activeElement;

        closeButtonRef.current?.focus();

        return () => {
            previousFocus?.focus();
        };
    }, []);

    return (
        <div className="modal-overlay" onClick={onClose}>

            <div
                ref={modalRef}
                className="job-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-header">
                    <h2 id="modal-title">Job Details</h2>

                    <button
                        ref={closeButtonRef}
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Close modal"
                    >
                        <X size={24} />
                    </button>
                </div>

                <img
                    className="modal-logo"
                    src={job.logo}
                    alt={job.company}
                />

                <h2>{job.title}</h2>
                <p className="modal-company">{job.company}</p>

                <div className="modal-details">
                    <p>Location: {job.location}</p>
                    <p>Salary: {job.salary}</p>
                    <p>Job Type: {job.type}</p>
                    <p>Experience: {job.level}</p>
                    <p>Posted: {job.posted}</p>
                </div>

                <p className="modal-note">
                    This is a demonstration job listing.
                </p>

                <button className="modal-btn" onClick={onClose}>
                    Close
                </button>

            </div>

        </div>
    );
}

export default JobModal;
