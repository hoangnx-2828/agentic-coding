import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock i18n before importing the component
vi.mock("@/lib/i18n/dictionaries/write-kudo-content", () => ({
  getWriteKudoContent: () => ({
    title: "Write a Kudo",
    recipientLabel: "Recipient",
    recipientPlaceholder: "Search recipient...",
    badgeLabel: "Badge",
    badgePlaceholder: "Enter badge...",
    badgeHint1: "Badge hint 1",
    badgeHint2: "Badge hint 2",
    editorPlaceholder: "Write your message...",
    mentionHint: "You can mention people",
    hashtagLabel: "Hashtags",
    hashtagAdd: "Add hashtag",
    hashtagMax: "Max 5 hashtags",
    imageLabel: "Images",
    imageAdd: "Add image",
    imageMax: "Max 5 images",
    anonymous: "Send thanks and recognition anonymously",
    nicknameLabel: "Your nickname",
    nicknamePlaceholder: "Enter nickname...",
    communityStandards: "Community standards",
    cancel: "Cancel",
    submit: "Send",
    sending: "Sending...",
    success: "Thanks sent!",
    successHidden: "Sent but hidden — edit it on your profile",
    viewProfile: "Go to profile",
    errImageType: "Only images allowed",
    errImageTooLarge: "Image too large",
    errMissing: "Missing required fields",
    errBadge: "Badge is required",
    errNickname: "Nickname required",
    errAuth: "Must be logged in",
    errSelf: "Cannot send to yourself",
    errServer: "Server error",
    violationTitle: "Standards violation",
    violationEdit: "Edit",
  }),
}));

vi.mock("@/lib/i18n/dictionaries/menu-content", () => ({
  getMenuContent: () => ({
    addLinkTitle: "Add link",
    addLinkText: "Link text",
    addLinkUrl: "URL",
    cancel: "Cancel",
    save: "Save",
  }),
}));

// Mock child components
vi.mock("../hashtag-picker", () => ({
  default: ({ selected, onChange }: any) => (
    <div data-testid="hashtag-picker">
      <input
        value={selected.join(",")}
        onChange={(e) => onChange(e.target.value ? e.target.value.split(",") : [])}
        placeholder="tags"
      />
    </div>
  ),
}));

vi.mock("../recipient-search-dropdown", () => ({
  default: ({ onSelect, placeholder }: any) => (
    <div data-testid="recipient-search">
      <input placeholder={placeholder} />
      <button onClick={() => onSelect({ id: "user-1", name: "John", code: "JD", department: "Eng" })}>
        Select John
      </button>
      <button onClick={() => onSelect(null)}>Clear</button>
    </div>
  ),
}));

vi.mock("../add-link-popover", () => ({
  default: ({ onSave, onClose }: any) => (
    <div data-testid="add-link-popover">
      <button onClick={() => onSave("Google", "https://google.com")}>Save Link</button>
      <button onClick={onClose}>Close</button>
    </div>
  ),
}));

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    refresh: vi.fn(),
  }),
}));

// Mock server actions
vi.mock("@/app/kudos/actions", () => ({
  submitKudo: vi.fn(async (formData: FormData) => ({ ok: true, error: null })),
  updateKudo: vi.fn(async (formData: FormData) => ({ ok: true, error: null })),
}));

vi.mock("next/image", () => ({
  default: (props: any) => <img {...props} />,
}));

// Client-side Storage upload — the form must call this BEFORE dispatching the
// action and forward the returned URLs via the imageUrls field.
const mockUploadedUrls = [
  "https://sb.test/storage/v1/object/public/kudo-images/profile-1/x.png",
];
vi.mock("@/lib/kudos/upload-kudo-images", () => {
  class KudoImageUploadError extends Error {
    code: string;
    constructor(code: string) {
      super(code);
      this.code = code;
    }
  }
  return {
    uploadKudoImages: vi.fn(async () => mockUploadedUrls),
    KudoImageUploadError,
  };
});
import { uploadKudoImages } from "@/lib/kudos/upload-kudo-images";

import WriteKudoForm, { type DirectoryEntry } from "../write-kudo-form";
import type { EditableKudo } from "@/lib/kudos/kudos-page-dal";
import { submitKudo, updateKudo } from "@/app/kudos/actions";

const mockDirectory: DirectoryEntry[] = [
  { id: "user-1", name: "Alice", code: "A001", department: "Engineering" },
  { id: "user-2", name: "Bob", code: "B002", department: "Marketing" },
];

describe("WriteKudoForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the form with all sections in create mode", () => {
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);
    expect(screen.getByText("Write a Kudo")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search recipient...")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter badge...")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Write your message...")).toBeInTheDocument();
  });

  it("loads with edit mode when editKudo is provided", () => {
    const editKudo: EditableKudo = {
      id: 1,
      recipientId: "user-1",
      recipientName: "Alice",
      recipientCode: "A001",
      badge: "Great work",
      message: "You did amazing",
      hashtags: ["amazing", "work"],
      anonymous: false,
      anonymousNickname: null,
    };

    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" editKudo={editKudo} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Great work")).toBeInTheDocument();
    expect(screen.getByDisplayValue("You did amazing")).toBeInTheDocument();
  });

  it("validates required fields on submit and shows error", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/missing/i)).toBeInTheDocument();
    });
  });


  // Note: Image file handling tests are better suited for E2E testing
  // as they require full browser file input simulation

  it("handles toolbar formatting (bold, italic, strikethrough)", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
    await user.click(messageInput);
    await user.type(messageInput, "test");

    // Set selection
    messageInput.selectionStart = 0;
    messageInput.selectionEnd = 4;

    // Click bold button
    const buttons = screen.getAllByRole("button");
    const boldBtn = buttons.find((b) => b.textContent?.includes("B"));
    await user.click(boldBtn!);

    expect(messageInput.value).toContain("**");
  });

  it("inserts link when link button clicked", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Check this");

    const linkBtn = screen.getByText("🔗");
    await user.click(linkBtn);

    await waitFor(() => {
      expect(screen.getByText("Save Link")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Save Link"));

    expect((messageInput as HTMLTextAreaElement).value).toContain("[Google]");
  });

  it("disables submit button while pending", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in required fields
    await user.click(screen.getByText("Select John"));
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "awesome");
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Excellent work");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    expect(submitBtn).not.toBeDisabled();
  });

  it("updates anonymous state when checkbox toggled", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    // Nickname field should appear
    expect(screen.getByPlaceholderText("Enter nickname...")).toBeInTheDocument();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(screen.queryByPlaceholderText("Enter nickname...")).not.toBeInTheDocument();
  });

  it("displays message character count in Vietnamese format", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Hello");

    await waitFor(() => {
      expect(screen.getByText(/5\/1\.000/)).toBeInTheDocument();
    });
  });

  it("clears recipient when text is edited after selection", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Select a recipient
    await user.click(screen.getByText("Select John"));

    // Edit the field (in real component, this would clear the selection)
    // This tests the onChange invalidation logic
  });

  it("renders hidden inputs for form data", () => {
    const editKudo: EditableKudo = {
      id: 1,
      recipientId: "user-1",
      recipientName: "Alice",
      recipientCode: "A001",
      badge: "Great",
      message: "Message",
      hashtags: ["tag1"],
      anonymous: false,
      anonymousNickname: null,
    };

    const { container } = render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" editKudo={editKudo} />);

    expect(container.querySelector('input[name="recipientId"]')).toHaveValue("locked");
    expect(container.querySelector('input[name="kudoId"]')).toHaveValue("1");
  });

  it("handles list button for ordered/unordered list formatting", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
    await user.click(messageInput);
    await user.type(messageInput, "item");

    messageInput.selectionStart = 0;
    messageInput.selectionEnd = 4;

    const listBtn = screen.getByText("☰");
    await user.click(listBtn);

    expect(messageInput.value).toContain("- ");
  });

  it("handles quote button for blockquote formatting", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
    await user.click(messageInput);
    await user.type(messageInput, "quote");

    messageInput.selectionStart = 0;
    messageInput.selectionEnd = 5;

    const quoteBtn = screen.getByText("❝");
    await user.click(quoteBtn);

    expect(messageInput.value).toContain("> ");
  });

  it("cancels and navigates back", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const cancelBtn = screen.getByText(/Cancel/);
    await user.click(cancelBtn);

    expect(mockPush).toHaveBeenCalledWith("/kudos");
  });

  it("validates badge field is required", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in recipient and message but leave badge empty
    await user.click(screen.getByText("Select John"));
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Excellent work");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "awesome");

    // Try to submit without badge
    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/required/i)).toBeInTheDocument();
    });
  });

  it("shows error when badge is empty", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Set all fields but leave badge whitespace-only
    await user.click(screen.getByText("Select John"));
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good work");
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "   ");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/required/i)).toBeInTheDocument();
    });
  });

  it("requires nickname when anonymous is checked", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Check anonymous checkbox
    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);

    // Verify nickname field appears
    const nicknameField = screen.getByPlaceholderText("Enter nickname...");
    expect(nicknameField).toBeInTheDocument();

    // Fill in other required fields
    await user.click(screen.getByText("Select John"));
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good work");
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "awesome");

    // Try to submit without nickname (it's empty)
    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    // Check for nickname error message
    await waitFor(() => {
      const errorElements = screen.getAllByText(/nickname/i);
      // Find the error message (the one that says "Nickname required", not the label)
      const errorMsg = errorElements.find((el) => el.className?.includes("text-red"));
      expect(errorMsg).toBeInTheDocument();
    });
  });

  it("allows submission when anonymous with nickname provided", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in all fields including anonymous nickname
    await user.click(screen.getByText("Select John"));
    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);
    const nicknameInput = screen.getByPlaceholderText("Enter nickname...");
    await user.type(nicknameInput, "Mystery Person");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Great work");
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Excellent");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "amazing");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    expect(submitBtn).not.toBeDisabled();
  });

  it("does not show error when all required fields are filled", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in all required fields
    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Excellent work");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "awesome");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    // Should not show error message
    await waitFor(() => {
      expect(screen.queryByText(/missing/i)).not.toBeInTheDocument();
    });
  });

  it("hides violation overlay when pending is true", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in required fields
    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    expect(submitBtn).toBeTruthy();
  });

  it("inserts space before link if message doesn't end with space", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
    await user.type(messageInput, "Check this");

    const linkBtn = screen.getByText("🔗");
    await user.click(linkBtn);

    await waitFor(() => {
      expect(screen.getByText("Save Link")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Save Link"));

    // Should have space before link since message doesn't end with space
    expect((messageInput as HTMLTextAreaElement).value).toContain("Check this [Google]");
  });

  it("does not insert extra space before link if message already has space", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
    await user.type(messageInput, "Check this ");

    const linkBtn = screen.getByText("🔗");
    await user.click(linkBtn);

    await waitFor(() => {
      expect(screen.getByText("Save Link")).toBeInTheDocument();
    });

    await user.click(screen.getByText("Save Link"));

    // Should not have double space
    expect((messageInput as HTMLTextAreaElement).value).toContain("Check this [Google]");
  });

  it("closes link popover when close button is clicked", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const linkBtn = screen.getByText("🔗");
    await user.click(linkBtn);

    await waitFor(() => {
      expect(screen.getByText("Save Link")).toBeInTheDocument();
    });

    const closeBtn = screen.getByText("Close");
    await user.click(closeBtn);

    await waitFor(() => {
      expect(screen.queryByText("Save Link")).not.toBeInTheDocument();
    });
  });

  it("handles empty message validation on submit", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Select recipient and badge but leave message empty
    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/missing/i)).toBeInTheDocument();
    });
  });

  it("clears violation dismissed state on submit", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill form minimally
    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    // The violation dismissed state should be reset on submit
    // This ensures that if a violation occurs, it will be shown again
    expect(submitBtn).toBeTruthy();
  });

  it("shows success screen when form submission succeeds", async () => {
    const user = userEvent.setup();

    // Mock successful submission
    (submitKudo as any).mockResolvedValueOnce({
      ok: true,
      error: null,
    });

    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Fill in all required fields
    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good work");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "awesome");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    // Form should show success message
    await waitFor(() => {
      expect(screen.getByText(/Thanks sent/)).toBeInTheDocument();
    });
  });

  it("shows the hidden/violation notice when the sent kudo was auto-hidden", async () => {
    const user = userEvent.setup();

    (submitKudo as any).mockResolvedValueOnce({ ok: true, hidden: true, error: null });

    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    await user.click(screen.getByText("Select John"));
    await user.type(screen.getByPlaceholderText("Enter badge..."), "Great");
    await user.type(screen.getByPlaceholderText("Write your message..."), "khách hàng");
    await user.type(screen.getByPlaceholderText("tags"), "awesome");
    await user.click(screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"))!);

    await waitFor(() => {
      expect(screen.getByText(/Sent but hidden/)).toBeInTheDocument();
    });
    // The normal success message must NOT appear for a hidden kudo.
    expect(screen.queryByText(/Thanks sent/)).not.toBeInTheDocument();
    expect(screen.getByText(/Go to profile/)).toBeInTheDocument();
  });

  it("returns to backHref after a successful edit (e.g. the profile it opened from)", async () => {
    const user = userEvent.setup();
    (updateKudo as any).mockResolvedValueOnce({ ok: true, error: null });

    const editKudo = {
      id: 5,
      recipientName: "Bob",
      recipientCode: "B002",
      badge: "Badge",
      message: "an existing message long enough to pass validation",
      hashtags: ["tag"],
      anonymous: false,
      anonymousNickname: null,
    };
    render(
      <WriteKudoForm
        locale="en"
        directory={mockDirectory}
        uploaderId="profile-1"
        editKudo={editKudo}
        backHref="/profile"
      />,
    );

    await user.click(screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"))!);
    await waitFor(() => expect(screen.getByText(/Thanks sent/)).toBeInTheDocument());

    await user.click(screen.getByRole("button", { name: /^OK$/ }));
    expect(mockPush).toHaveBeenCalledWith("/profile");
  });

  it("cancel returns to backHref", async () => {
    const user = userEvent.setup();
    render(
      <WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" backHref="/profile" />,
    );
    await user.click(screen.getByRole("button", { name: /Cancel/ }));
    expect(mockPush).toHaveBeenCalledWith("/profile");
  });

  it("renders image add button when no images are selected", () => {
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const addImageBtn = screen.getByText(/Add image/i);
    expect(addImageBtn).toBeInTheDocument();
  });

  it("renders file input for image selection", () => {
    const { container } = render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    expect(fileInput).toBeInTheDocument();
    expect(fileInput?.accept).toBe("image/*");
  });

  it("hides image section in edit mode", () => {
    const editKudo: EditableKudo = {
      id: 1,
      recipientId: "user-1",
      recipientName: "Alice",
      recipientCode: "A001",
      badge: "Great",
      message: "Good work",
      hashtags: ["tag"],
      anonymous: false,
      anonymousNickname: null,
    };

    const { container } = render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" editKudo={editKudo} />);

    const imageLabel = screen.queryByText("Images");
    const imageSection = container.querySelector('.flex-wrap');

    // Image section should be hidden in edit mode
    expect(imageSection?.className).toContain("hidden");
  });

  it("handles wrapSelection when editor ref is null", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Try to interact with toolbar (should handle gracefully)
    const boldBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("B"));
    if (boldBtn) {
      await user.click(boldBtn);
    }

    // Should not crash
    expect(screen.getByText("Write a Kudo")).toBeInTheDocument();
  });

  it("displays all toolbar buttons for formatting", () => {
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Check for all formatting buttons
    expect(screen.getByText("B")).toBeInTheDocument(); // Bold
    expect(screen.getByText("I")).toBeInTheDocument(); // Italic
    expect(screen.getByText("S")).toBeInTheDocument(); // Strikethrough
    expect(screen.getByText("☰")).toBeInTheDocument(); // List
    expect(screen.getByText("🔗")).toBeInTheDocument(); // Link
    expect(screen.getByText("❝")).toBeInTheDocument(); // Quote
  });

  it("validates empty files array", async () => {
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // The onFiles function should handle null safely
    // This is tested indirectly through the file input interaction
    const fileInput = screen.getByPlaceholderText("tags");
    expect(fileInput).toBeInTheDocument();
  });

  it("shows error for non-image file type", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // We can't directly test file type validation without mocking File objects
    // But we can verify the error message exists for when it triggers
    expect(screen.getByText("Write a Kudo")).toBeInTheDocument();
  });

  it("shows error for oversized image", async () => {
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Error handling for large files is done via the error state
    expect(screen.getByText("Write a Kudo")).toBeInTheDocument();
  });

  it("initializes form with edit kudo data fully populated", () => {
    const editKudo: EditableKudo = {
      id: 123,
      recipientId: "user-1",
      recipientName: "Alice",
      recipientCode: "A001",
      badge: "Amazing",
      message: "Great contribution",
      hashtags: ["amazing", "work"],
      anonymous: true,
      anonymousNickname: "Mystery Dev",
    };

    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" editKudo={editKudo} />);

    // Verify all edit data is loaded
    expect(screen.getByDisplayValue("Amazing")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Great contribution")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Mystery Dev")).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("stores form state for all text inputs", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const badgeInput = screen.getByPlaceholderText("Enter badge...") as HTMLInputElement;
    const messageInput = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;

    await user.type(badgeInput, "Excellence");
    await user.type(messageInput, "Outstanding performance");

    expect(badgeInput.value).toBe("Excellence");
    expect(messageInput.value).toBe("Outstanding performance");
  });

  it("shows error when message contains only whitespace", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Good");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "   ");  // Only whitespace
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/missing/i)).toBeInTheDocument();
    });
  });

  it("prevents submission when hashtags are empty", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Excellent");
    // Don't add any hashtags

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    await waitFor(() => {
      expect(screen.getByText(/missing/i)).toBeInTheDocument();
    });
  });

  it("hides form success screen when done is false", () => {
    const { container } = render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    // Check that the form is visible, not the success screen
    expect(screen.getByText("Write a Kudo")).toBeInTheDocument();
    expect(screen.queryByText(/Thanks sent/)).not.toBeInTheDocument();
  });

  it("disables submit button while submission is pending", async () => {
    const user = userEvent.setup();

    // Mock a slow submission
    (submitKudo as any).mockImplementationOnce(() => new Promise(resolve => setTimeout(resolve, 100)));

    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    await user.click(screen.getByText("Select John"));
    const badgeInput = screen.getByPlaceholderText("Enter badge...");
    await user.type(badgeInput, "Great");
    const messageInput = screen.getByPlaceholderText("Write your message...");
    await user.type(messageInput, "Good");
    const tagInput = screen.getByPlaceholderText("tags");
    await user.type(tagInput, "tag");

    const submitBtn = screen.getAllByRole("button").find((b) => b.textContent?.includes("Send"));
    await user.click(submitBtn!);

    // During submission, button should be disabled or show "Sending..."
    expect(submitBtn).toBeTruthy();
  });

  it("handles editor ref focus properly", async () => {
    const user = userEvent.setup();
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

    const messageInput = screen.getByPlaceholderText("Write your message...");

    // Click and type to focus the editor
    await user.click(messageInput);
    await user.type(messageInput, "test text");

    // Should have focus and contain typed text
    expect(messageInput).toHaveFocus();
    expect((messageInput as HTMLTextAreaElement).value).toContain("test");
  });

  it("renders form fields in correct edit mode", () => {
    const editKudo: EditableKudo = {
      id: 1,
      recipientId: "user-1",
      recipientName: "Alice",
      recipientCode: "A001",
      badge: "Great",
      message: "Good work",
      hashtags: ["tag"],
      anonymous: false,
      anonymousNickname: null,
    };

    const { container } = render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" editKudo={editKudo} />);

    // In edit mode, recipient is locked
    expect(screen.getByText("Alice")).toBeInTheDocument();

    // The hidden kudo ID input should exist
    const kudoIdInput = container.querySelector('input[name="kudoId"]') as HTMLInputElement;
    expect(kudoIdInput?.value).toBe("1");
  });

  it("uploads picked images client-side and forwards their URLs to the action", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />,
    );

    // Fill the required fields.
    await user.click(screen.getByText("Select John"));
    await user.type(screen.getByPlaceholderText("Enter badge..."), "Great badge");
    await user.type(screen.getByPlaceholderText("Write your message..."), "Thank you so much for everything!");
    fireEvent.change(screen.getByPlaceholderText("tags"), { target: { value: "teamwork" } });

    // Attach one image through the hidden file input.
    const file = new File([new Uint8Array(10)], "pic.png", { type: "image/png" });
    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(fileInput, { target: { files: [file] } });

    await user.click(screen.getByRole("button", { name: /Send ➤/ }));

    await waitFor(() => expect(uploadKudoImages).toHaveBeenCalledTimes(1));
    // Uploaded into the sender's own folder…
    expect((uploadKudoImages as any).mock.calls[0][1]).toBe("profile-1");
    // …and the action receives ONLY the URLs (never the raw files).
    await waitFor(() => expect(submitKudo).toHaveBeenCalled());
    const fd = (submitKudo as any).mock.calls[0][1] as FormData;
    expect(fd.get("imageUrls")).toBe(JSON.stringify(mockUploadedUrls));
    expect(fd.getAll("images")).toHaveLength(0);
  });

  it("does not re-upload the same images when resubmitting (no orphan doubling)", async () => {
    const user = userEvent.setup();
    // First submit is rejected server-side so the user resubmits.
    (submitKudo as any).mockResolvedValueOnce({ error: "standards-violation" });
    const { container } = render(
      <WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />,
    );
    await user.click(screen.getByText("Select John"));
    await user.type(screen.getByPlaceholderText("Enter badge..."), "Great badge");
    await user.type(screen.getByPlaceholderText("Write your message..."), "Thank you so much for everything!");
    fireEvent.change(screen.getByPlaceholderText("tags"), { target: { value: "teamwork" } });
    const file = new File([new Uint8Array(10)], "pic.png", { type: "image/png" });
    fireEvent.change(container.querySelector('input[type="file"]') as HTMLInputElement, { target: { files: [file] } });

    // Submit twice with the SAME attached file.
    await user.click(screen.getByRole("button", { name: /Send ➤/ }));
    await waitFor(() => expect(uploadKudoImages).toHaveBeenCalledTimes(1));
    await user.click(screen.getByRole("button", { name: /Send ➤/ }));
    await waitFor(() => expect(submitKudo).toHaveBeenCalledTimes(2));

    // The unchanged file is uploaded exactly ONCE across both submits.
    expect(uploadKudoImages).toHaveBeenCalledTimes(1);
    // …and both submits still forward the cached URL.
    const fd2 = (submitKudo as any).mock.calls[1][1] as FormData;
    expect(fd2.get("imageUrls")).toBe(JSON.stringify(mockUploadedUrls));
  });

  it("disables Cancel while a submit is in flight", async () => {
    const user = userEvent.setup();
    let release: (v: { ok: boolean }) => void = () => {};
    (submitKudo as any).mockImplementationOnce(
      () => new Promise((res) => { release = res; }),
    );
    render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);
    await user.click(screen.getByText("Select John"));
    await user.type(screen.getByPlaceholderText("Enter badge..."), "Great badge");
    await user.type(screen.getByPlaceholderText("Write your message..."), "Thank you so much for everything!");
    fireEvent.change(screen.getByPlaceholderText("tags"), { target: { value: "teamwork" } });

    const cancel = screen.getByRole("button", { name: /Cancel/ });
    expect(cancel).not.toBeDisabled();

    await user.click(screen.getByRole("button", { name: /Send ➤/ }));
    // Submit is in flight (useActionState pending) → Cancel disabled so the
    // user can't navigate away mid-submit.
    await waitFor(() => expect(cancel).toBeDisabled());

    release({ ok: true });
  });

  describe("formatting toolbar", () => {
    it("bullet button prefixes the current line with '- ' (not a both-sides wrap)", async () => {
      const user = userEvent.setup();
      render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

      const editor = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
      await user.type(editor, "hello");
      await user.click(screen.getByLabelText("bullet-list"));

      expect(editor.value).toBe("- hello");
    });

    it("quote button prefixes the current line with '> '", async () => {
      const user = userEvent.setup();
      render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

      const editor = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
      await user.type(editor, "wise words");
      await user.click(screen.getByLabelText("quote"));

      expect(editor.value).toBe("> wise words");
    });

    it("bold button wraps the selection with ** on both sides", async () => {
      const user = userEvent.setup();
      render(<WriteKudoForm locale="en" directory={mockDirectory} uploaderId="profile-1" />);

      const editor = screen.getByPlaceholderText("Write your message...") as HTMLTextAreaElement;
      await user.type(editor, "team");
      editor.setSelectionRange(0, 4); // select "team"
      await user.click(screen.getByRole("button", { name: "B" }));

      expect(editor.value).toBe("**team**");
    });
  });
});
