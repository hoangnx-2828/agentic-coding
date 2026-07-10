import { describe, it, expect } from "vitest";
import { checkCommunityStandards, type StandardsCheck } from "../content-standards";

describe("content-standards", () => {
  describe("checkCommunityStandards", () => {
    describe("valid content", () => {
      it("should pass clean content", () => {
        const result = checkCommunityStandards("Good Job", "This is excellent work you've done here.");
        expect(result.ok).toBe(true);
        expect(result.violations).toEqual([]);
      });

      it("should pass content with no violations", () => {
        const result = checkCommunityStandards(
          "Amazing Contributor",
          "Your dedication and hard work have made a real difference to the team.",
        );
        expect(result.ok).toBe(true);
        expect(result.violations.length).toBe(0);
      });

      it("should handle empty badges", () => {
        const result = checkCommunityStandards("", "This is a long and thoughtful message about someone's work.");
        expect(result.ok).toBe(true);
        expect(result.violations.length).toBe(0);
      });
    });

    describe("Rule 1: Profanity and offensive wording", () => {
      it("should detect Vietnamese profanity", () => {
        const result = checkCommunityStandards("Badge", "Đụ má, đéo gì vậy");
        expect(result.violations).toContain(1);
      });

      it("should detect English profanity", () => {
        const result = checkCommunityStandards("Badge", "This is fucking stupid shit");
        expect(result.violations).toContain(1);
      });

      it("should be case-insensitive for profanity", () => {
        const result = checkCommunityStandards("Badge", "ĐỤ MÁ");
        expect(result.violations).toContain(1);
      });

      it("should detect multiple profanity words", () => {
        const result = checkCommunityStandards("Badge", "fuck shit bitch");
        expect(result.violations).toContain(1);
      });

      it("should not flag partial matches", () => {
        const result = checkCommunityStandards("Badge", "Address this issue");
        expect(result.violations).not.toContain(1);
      });
    });

    describe("Rule 2: Sensitive topics", () => {
      it("should detect politics keywords", () => {
        const result = checkCommunityStandards("Badge", "chính trị quốc gia");
        expect(result.violations).toContain(2);
      });

      it("should detect religion keywords", () => {
        const result = checkCommunityStandards("Badge", "tôn giáo là quan trọng");
        expect(result.violations).toContain(2);
      });

      it("should detect gender discrimination", () => {
        const result = checkCommunityStandards("Badge", "phân biệt giới tính");
        expect(result.violations).toContain(2);
      });

      it("should detect discrimination keywords", () => {
        const result = checkCommunityStandards("Badge", "kỳ thị người khác");
        expect(result.violations).toContain(2);
      });
    });

    describe("Rule 3: Confidential business figures", () => {
      it("should detect revenue keywords", () => {
        const result = checkCommunityStandards("Badge", "doanh thu năm nay là 100 tỷ");
        expect(result.violations).toContain(3);
      });

      it("should detect contract keywords", () => {
        const result = checkCommunityStandards("Badge", "hợp đồng trị giá 500 triệu");
        expect(result.violations).toContain(3);
      });

      it("should detect KPI keywords", () => {
        const result = checkCommunityStandards("Badge", "kpi là 85%");
        expect(result.violations).toContain(3);
      });

      it("should detect English revenue/contract", () => {
        const result = checkCommunityStandards("Badge", "revenue of 1 million and contract value");
        expect(result.violations).toContain(3);
      });
    });

    describe("Rule 5: Personal contact information", () => {
      it("should detect email addresses", () => {
        const result = checkCommunityStandards("Badge", "Contact me at test@example.com");
        expect(result.violations).toContain(5);
      });

      it("should detect various email formats", () => {
        const result = checkCommunityStandards("Badge", "user.name+tag@domain.co.uk");
        expect(result.violations).toContain(5);
      });

      it("should detect Vietnamese phone numbers with +84", () => {
        const result = checkCommunityStandards("Badge", "Call me at +84912345678");
        expect(result.violations).toContain(5);
      });

      it("should detect Vietnamese phone numbers with 0", () => {
        const result = checkCommunityStandards("Badge", "My number is 0912345678");
        expect(result.violations).toContain(5);
      });

      it("should not flag short phone-like patterns", () => {
        const result = checkCommunityStandards("Badge", "Ext. 0123");
        expect(result.violations).not.toContain(5);
      });
    });

    describe("Rule 7: Too short / no context", () => {
      it("should detect content shorter than 30 chars", () => {
        const result = checkCommunityStandards("Badge", "Good job!");
        expect(result.violations).toContain(7);
      });

      it("should accept content exactly 30 chars", () => {
        const result = checkCommunityStandards("Badge", "This is exactly 30 characters!");
        expect(result.violations).not.toContain(7);
      });

      it("should accept content longer than 30 chars", () => {
        const result = checkCommunityStandards("Badge", "This is longer than thirty characters and should pass.");
        expect(result.violations).not.toContain(7);
      });

      it("should trim whitespace when checking length", () => {
        const result = checkCommunityStandards("Badge", "   Short   ");
        expect(result.violations).toContain(7);
      });

      it("should count Vietnamese characters correctly", () => {
        const result = checkCommunityStandards("Badge", "Cảm ơn bạn rất nhiều vì sự giúp đỡ quý báu của bạn!");
        expect(result.violations).not.toContain(7);
      });
    });

    describe("Rule 9: Punctuation-only / no meaningful content", () => {
      it("should detect punctuation-only messages", () => {
        const result = checkCommunityStandards("Badge", ".......");
        expect(result.violations).toContain(9);
      });

      it("should detect comma-only messages", () => {
        const result = checkCommunityStandards("Badge", ",,,,");
        expect(result.violations).toContain(9);
      });

      it("should detect special characters only", () => {
        const result = checkCommunityStandards("Badge", "!@#$%^&*()?");
        expect(result.violations).toContain(9);
      });

      it("should accept messages with letters and punctuation", () => {
        const result = checkCommunityStandards("Badge", "Great work!!! Well done!!");
        expect(result.violations).not.toContain(9);
      });

      it("should accept messages with numbers and punctuation", () => {
        const result = checkCommunityStandards("Badge", "You increased sales by 50%!!!");
        expect(result.violations).not.toContain(9);
      });

      it("should accept Vietnamese text with punctuation", () => {
        const result = checkCommunityStandards("Badge", "Rất tuyệt vời!!!");
        expect(result.violations).not.toContain(9);
      });

      it("should not flag empty messages for rule 9", () => {
        const result = checkCommunityStandards("Badge", "");
        expect(result.violations).not.toContain(9);
      });
    });

    describe("multiple violations", () => {
      it("should detect multiple violations at once", () => {
        const result = checkCommunityStandards(
          "Badge",
          "fuck shit, contact me at test@example.com",
        );
        expect(result.ok).toBe(false);
        expect(result.violations).toContain(1);
        expect(result.violations).toContain(5);
      });

      it("should have ok=false when any violation exists", () => {
        const result = checkCommunityStandards("Badge", "Short");
        expect(result.ok).toBe(false);
      });

      it("should collect all distinct violations", () => {
        const result = checkCommunityStandards(
          "Badge with profanity",
          "fuck damn, also political content about chính trị, is clearly longer than minimum character requirement",
        );
        expect(result.violations).toContain(1);
        expect(result.violations).toContain(2);
        expect(result.violations).not.toContain(7);
      });
    });

    describe("badge and message combined", () => {
      it("should check both badge and message together", () => {
        const result = checkCommunityStandards("Fuck yeah", "Valid message content here");
        expect(result.violations).toContain(1);
      });

      it("should combine badge and message with newline for checking", () => {
        const result = checkCommunityStandards("Good Badge", "This is a good message with well over thirty characters for sure");
        expect(result.ok).toBe(true);
      });
    });

    describe("edge cases", () => {
      it("should handle very long messages", () => {
        const longMsg = "a".repeat(10000);
        const result = checkCommunityStandards("Badge", longMsg);
        expect(result.ok).toBe(true);
      });

      it("should handle Unicode characters", () => {
        const result = checkCommunityStandards("Badge", "Cảm ơn bạn rất nhiều lần vì sự giúp đỡ tuyệt vời! 🎉");
        expect(result.ok).toBe(true);
      });

      it("should handle mixed Vietnamese and English", () => {
        const result = checkCommunityStandards(
          "Super Badge",
          "You are a great contributor! Bạn rất tuyệt vời!",
        );
        expect(result.ok).toBe(true);
      });

      it("should return violations array as array type", () => {
        const result = checkCommunityStandards("Badge", "Short");
        expect(Array.isArray(result.violations)).toBe(true);
      });

      it("should have ok property matching violations length", () => {
        const result1 = checkCommunityStandards("Badge", "Good message with length over 30 characters");
        expect(result1.ok).toBe(result1.violations.length === 0);

        const result2 = checkCommunityStandards("Badge", "Short");
        expect(result2.ok).toBe(result2.violations.length === 0);
      });
    });

    describe("Rule 4: External partner/customer/org mentions", () => {
      it("flags mentions of khách hàng / đối tác", () => {
        expect(checkCommunityStandards("Badge", "Cảm ơn đã chăm sóc khách hàng của dự án chu đáo.").violations).toContain(4);
        expect(checkCommunityStandards("Badge", "Bạn phối hợp với đối tác rất chuyên nghiệp thời gian qua.").violations).toContain(4);
      });

      it("flags corporate suffixes (Inc / Co., Ltd / JSC)", () => {
        expect(checkCommunityStandards("Badge", "Great work closing the deal with Acme Inc last week here.").violations).toContain(4);
        expect(checkCommunityStandards("Badge", "You impressed FPT Co., Ltd during the review session here.").violations).toContain(4);
      });

      it("does not flag generic internal praise", () => {
        expect(checkCommunityStandards("Badge", "You handled the internal project so smoothly, well done team!").violations).not.toContain(4);
      });
    });

    describe("Rule 3: money amounts without keywords", () => {
      it("flags explicit money amounts", () => {
        expect(checkCommunityStandards("Badge", "Bạn giúp team tiết kiệm được 500 triệu trong quý vừa rồi.").violations).toContain(3);
        expect(checkCommunityStandards("Badge", "You saved us 20000 USD on the migration effort, amazing job.").violations).toContain(3);
      });

      it("does not flag a bare percentage as confidential", () => {
        expect(checkCommunityStandards("Badge", "You improved the page speed by 50% which is fantastic work!").violations).not.toContain(3);
      });
    });

    describe("Rule 5: address / family / national ID", () => {
      it("flags home address keywords", () => {
        expect(checkCommunityStandards("Badge", "Ghé địa chỉ nhà mình chơi nhé, cảm ơn bạn nhiều lắm luôn!").violations).toContain(5);
      });
      it("flags national ID keywords", () => {
        expect(checkCommunityStandards("Badge", "Gửi giúp mình số cccd để làm thủ tục giúp nhé, cảm ơn bạn!").violations).toContain(5);
      });
      it("flags family references", () => {
        expect(checkCommunityStandards("Badge", "Nhờ bạn mà con gái mình học hành tiến bộ hẳn, cảm ơn nha!").violations).toContain(5);
      });
    });

    describe("Rule 1: Vietnamese false-positive guard (diacritics disambiguate slurs)", () => {
      it("does NOT flag everyday words that unaccented would collide with slurs", () => {
        // lồng≠lồn, các≠cặc, đĩa≠đĩ, dẻo≠đéo, lớn≠lồn — all clean, must not trip rule 1.
        const clean = "Bạn lồng ghép các ý tưởng lớn rất khéo, tư duy dẻo dai, cái đĩa dữ liệu gọn gàng.";
        expect(checkCommunityStandards("Badge", clean).violations).not.toContain(1);
      });

      it("still catches a real slur with diacritics", () => {
        expect(checkCommunityStandards("Badge", "cái thằng này đúng là đồ óc chó, làm ăn chẳng ra gì cả!").violations).toContain(1);
      });
    });

    describe("false-positive fixes (code review)", () => {
      it("does NOT flag '10 đồng nghiệp' as a confidential figure (rule 3)", () => {
        // "đồng" folds to "dong" — must not collide with đồng nghiệp/đội/hành.
        expect(checkCommunityStandards("Badge", "Cảm ơn 10 đồng nghiệp đã hỗ trợ dự án rất nhiệt tình!").violations).not.toContain(3);
      });

      it("still flags a real money amount (rule 3)", () => {
        expect(checkCommunityStandards("Badge", "Bạn giúp tiết kiệm 500 triệu cho dự án, quá tuyệt vời!").violations).toContain(3);
      });

      it("does NOT flag standalone English 'DM me' as profanity (rule 1)", () => {
        expect(checkCommunityStandards("Badge", "DM me anytime, thanks so much for all your help here!").violations).not.toContain(1);
      });

      it("does NOT flag a 10-digit phone substring inside a longer number (rule 5)", () => {
        expect(checkCommunityStandards("Badge", "Order code 20912345678 shipped successfully today, thank you!").violations).not.toContain(5);
      });

      it("still flags a real standalone VN phone number (rule 5)", () => {
        expect(checkCommunityStandards("Badge", "Gọi mình nhé 0912345678, cảm ơn bạn nhiều lắm luôn nha!").violations).toContain(5);
      });
    });
  });
});
