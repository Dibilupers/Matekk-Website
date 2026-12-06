UPDATE "Questions"
SET "correct_answer" = '[2,3,0,1]'
WHERE "module" = 'CCNA'
  AND "topic" = 'IPv4 Addressing'
  AND "question_type" = 'match'
  AND "question_text" = 'Match each IPv4 address range with its common use.'
  AND "match_items" = '["Private address space","IPv4 multicast address space","Loopback address space","Link-local automatic addressing space"]'::jsonb;
