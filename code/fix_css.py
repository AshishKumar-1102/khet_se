import re

with open('style.css', 'r', encoding='utf-8') as f:
    content = f.read()

# The last good line is the end of .delivery-tracker-partner
target = "  .delivery-tracker-partner {\n    font-size: 0.72rem;\n    color: #999;\n    text-transform: uppercase;\n    letter-spacing: 0.04em;\n    margin-top: 2px;\n  }"

# The next good line is .rider-chat-close {
next_target = "  .rider-chat-close {\n    background: rgba(255, 255, 255, 0.2);"

if target in content and next_target in content:
    start_idx = content.find(target) + len(target)
    end_idx = content.find(next_target)
    
    replacement = '''
  .delivery-tracker-eta {
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--leaf);
    margin-top: 4px;
  }
  .delivery-tracker-actions {
    display: flex;
    gap: 8px;
    margin-top: 4px;
  }
  .delivery-tracker-actions button {
    flex: 1;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 0.82rem;
    padding: 10px 8px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.15s ease;
  }
  .delivery-tracker-actions .btn-call {
    background: var(--earth);
    color: white;
  }
  .delivery-tracker-actions .btn-call:hover {
    background: var(--leaf);
  }
  .delivery-tracker-actions .btn-chat {
    background: var(--mist);
    color: var(--earth);
  }
  .rider-chat-panel {
    position: fixed;
    right: 18px;
    bottom: 100px;
    z-index: 365;
    width: min(320px, calc(100vw - 36px));
    max-height: min(420px, 55vh);
    background: white;
    border-radius: 16px;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.16);
    border: 1px solid rgba(0, 0, 0, 0.06);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    opacity: 0;
    transform: translateY(16px) scale(0.97);
    pointer-events: none;
    visibility: hidden;
    transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s;
  }
  .rider-chat-panel.open {
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
    visibility: visible;
  }
  .rider-chat-head {
    padding: 12px 14px;
    background: linear-gradient(135deg, var(--earth), var(--leaf));
    color: white;
    font-weight: 600;
    font-size: 0.88rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
'''
    new_content = content[:start_idx] + replacement + content[end_idx:]
    with open('style.css', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("CSS fixed successfully!")
else:
    print("Could not find the targets.")
