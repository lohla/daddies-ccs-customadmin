<?php
/**
 * @author      Guidance Magento Team <magento@guidance.com>
 * @category    Daddies
 * @package     CustomProduct
 * @copyright   Copyright (c) 2021 Guidance Solutions (http://www.guidance.com)
 */
class Daddies_CustomProduct_Model_Quasi_Attribute_Source_SpecialCollab
    extends Daddies_CustomProduct_Model_Quasi_Attribute_Source
{
    public function __construct()
    {
        $this->addFilterByType(Daddies_CustomProduct_Model_Quasi_SpecialCollab::TYPE_CODE);
    }
}
