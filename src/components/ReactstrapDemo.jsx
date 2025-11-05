import { useState } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Tooltip,
} from "reactstrap";

export default function ReactstrapDemo() {
  const [modalOpen, setModalOpen] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Day 4: Reactstrap Components 🎯</h1>

      {/* Tooltip button */}
      <Button id="tooltip-btn" color="info" className="me-3">
        Hover me
      </Button>
      <Tooltip
        target="tooltip-btn"
        isOpen={tooltipOpen}
        toggle={() => setTooltipOpen(!tooltipOpen)}
        placement="right"
      >
        This is a tooltip via Popper.js 🎈
      </Tooltip>

      {/* Modal trigger */}
      <Button color="primary" onClick={() => setModalOpen(true)}>
        Open Modal
      </Button>

      <Modal isOpen={modalOpen} toggle={() => setModalOpen(false)}>
        <ModalHeader toggle={() => setModalOpen(false)}>
          Reactstrap Modal
        </ModalHeader>
        <ModalBody>
          Hello from Reactstrap! You can use Bootstrap components easily.
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
